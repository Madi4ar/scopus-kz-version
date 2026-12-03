// Харвестер метаданных статей через OAI-PMH (или Crossref — см. harvestCrossref) для журналов из реестра.
// Запускается по cron (pg_cron -> net.http_post с service_role ключом) или вручную.
//
// Для каждого активного журнала с заполненным oai_endpoint:
//   1. делает ListRecords (metadataPrefix=oai_dc), постранично через resumptionToken;
//   2. при повторном запуске использует last_crawled_at как `from`, чтобы тянуть только новое/обновлённое;
//   3. нормализует Dublin Core в строки таблицы `articles` и делает upsert по (journal_id, oai_identifier);
//   4. по завершении журнала обновляет journals.last_crawled_at.
//
// Журналов в реестре ~200, за один вызов всех не пройти (лимит времени Edge Function),
// поэтому вызов работает в пределах TIME_BUDGET_MS и обрабатывает журналы, которым "пора":
// сначала недохарвещенные (есть сохранённый resumptionToken), потом никогда не харвещенные,
// потом самые давние. Недоделанный журнал сохраняет resumptionToken и продолжает со
// следующего вызова (cron запускает функцию каждые 10 минут).

import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { XMLParser } from "npm:fast-xml-parser@4.5.0";

const TIME_BUDGET_MS = 90_000;
const CONCURRENCY = 4;
const REFRESH_AFTER_HOURS = 20;
const FETCH_TIMEOUT_MS = 40_000;
const USER_AGENT = "scopus-kz-registry-harvester/0.2 (+MVP pilot)";
// Часть сайтов (Elpub/NEICON и др.) обрывает соединение для любого небраузерного UA,
// для них в реестре стоит journals.oai_browser_user_agent = true.
const BROWSER_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0 Safari/537.36";

// Только "record" форсируем в массив (чтобы страница с 1 записью не ломала .map()).
// Остальные повторяемые dc:* поля (title, creator, subject, identifier, ...) нормализуются
// через toArray() ниже — forcing их здесь по имени тега задевает и header.identifier
// (единственный OAI-идентификатор записи), который не должен быть массивом.
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  removeNSPrefix: true,
  isArray: (name: string, jPath: string) => name === "record" || jPath.endsWith(".ListRecords.record"),
});

function textOf(node: unknown): string {
  if (node == null) return "";
  if (typeof node === "string") return node.trim();
  if (typeof node === "object" && "#text" in (node as Record<string, unknown>)) {
    return String((node as Record<string, unknown>)["#text"]).trim();
  }
  return "";
}

function langOf(node: unknown): string {
  if (node == null || typeof node !== "object") return "";
  const o = node as Record<string, unknown>;
  return String(o["@_lang"] ?? o["@_xml:lang"] ?? "").toLowerCase();
}

function toArray<T>(v: T | T[] | undefined | null): T[] {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}

function pickPreferred(nodes: unknown[], order = ["ru", "en", "kk"]): string {
  if (nodes.length === 0) return "";
  for (const pref of order) {
    const hit = nodes.find((n) => langOf(n).startsWith(pref));
    if (hit) return textOf(hit);
  }
  return textOf(nodes[0]);
}

function classifyIdentifier(raw: string): { doi?: string; pdf?: string; article?: string } {
  const doiMatch = raw.match(/(?:doi\.org\/|^)(10\.\d{4,9}\/\S+)$/i);
  if (doiMatch) return { doi: doiMatch[1] };
  if (/\.pdf($|\?)/i.test(raw) || /\/download\//i.test(raw)) return { pdf: raw };
  if (/^https?:\/\//i.test(raw)) return { article: raw };
  return {};
}

function extractVolumeIssuePages(source: string): { volume: string | null; issue: string | null; pages: string | null } {
  const vol = source.match(/Vol\.?\s*(\d+)/i);
  const iss = source.match(/No\.?\s*(\d+)/i);
  const pages = source.match(/(\d+)\s*[-–]\s*(\d+)\s*$/);
  return {
    volume: vol ? vol[1] : null,
    issue: iss ? iss[1] : null,
    pages: pages ? `${pages[1]}-${pages[2]}` : null,
  };
}

// Самый ранний год в скобках из описаний выпуска: «…; Vol. 6 No. 1 (2019); 285-295».
function sourceYear(sources: string[]): number | null {
  let best: number | null = null;
  for (const s of sources) {
    for (const m of s.matchAll(/\((\d{4})\)/g)) {
      const y = Number(m[1]);
      if (y >= 1950 && y <= 2030 && (best === null || y < best)) best = y;
    }
  }
  return best;
}

function toMetadataQuality(row: Record<string, unknown>): "complete" | "partial" | "minimal" {
  const has = (k: string) => Boolean(row[k]);
  if (has("doi") && has("abstract") && has("authors") && has("keywords")) return "complete";
  if (has("authors") && (has("abstract") || has("doi"))) return "partial";
  return "minimal";
}

interface Journal {
  id: string;
  name: string;
  oai_endpoint: string | null;
  crawler_type: string | null;
  issn_print: string | null;
  issn_online: string | null;
  last_crawled_at: string | null;
  harvest_resumption_token: string | null;
  oai_browser_user_agent: boolean;
}

function recordToArticleRow(journalId: string, record: Record<string, unknown>) {
  const header = (record.header ?? {}) as Record<string, unknown>;
  if (String(header["@_status"] ?? "") === "deleted") return null;

  const oaiIdentifier = textOf(header.identifier);
  const metadata = (record.metadata ?? {}) as Record<string, unknown>;
  const dc = (metadata.dc ?? {}) as Record<string, unknown>;

  const titles = toArray(dc.title);
  const creators = toArray(dc.creator);
  const subjects = toArray(dc.subject);
  const descriptions = toArray(dc.description);
  const dates = toArray(dc.date);
  const identifiers = toArray(dc.identifier).map(textOf).filter(Boolean);
  const sources = toArray(dc.source);
  const languages = toArray(dc.language);

  let doi: string | null = null;
  let pdfUrl: string | null = null;
  let articleUrl: string | null = null;
  for (const id of identifiers) {
    const c = classifyIdentifier(id);
    if (c.doi && !doi) doi = c.doi;
    if (c.pdf && !pdfUrl) pdfUrl = c.pdf;
    if (c.article && !articleUrl) articleUrl = c.article;
  }
  if (!articleUrl && identifiers.length > 0) articleUrl = identifiers[0];

  const sourceText = sources.length ? textOf(sources[0]) : "";
  const { volume, issue, pages } = extractVolumeIssuePages(sourceText);

  const setSpec = toArray(header.setSpec).map(textOf).join(", ");
  const section = setSpec.includes(":") ? setSpec.split(":").slice(1).join(":") : setSpec || null;

  const pubDateRaw = dates.length ? textOf(dates[0]) : "";
  let pubDate = /^\d{4}-\d{2}-\d{2}/.test(pubDateRaw) ? pubDateRaw.slice(0, 10) : null;
  // dc:date у многих OJS — дата загрузки статьи на сайт / переезда на новую платформу,
  // а не выхода номера («Vol. 6 No. 1 (2019)» с dc:date 2025-06-25). Если в dc:source год
  // выпуска раньше — берём его (день неизвестен, ставим 1 января и помечаем в raw_metadata).
  // То же правило применено к уже собранным статьям миграцией 20261013110000.
  const issueYear = sourceYear(sources.map(textOf));
  let dateFromIssue = false;
  if (issueYear && (!pubDate || issueYear < Number(pubDate.slice(0, 4)))) {
    pubDate = `${issueYear}-01-01`;
    dateFromIssue = true;
  }

  const row: Record<string, unknown> = {
    journal_id: journalId,
    oai_identifier: oaiIdentifier,
    title: pickPreferred(titles) || "(без названия)",
    authors: creators.map(textOf).filter(Boolean).join("; ") || null,
    abstract: pickPreferred(descriptions) || null,
    keywords: subjects.map(textOf).filter(Boolean).join("; ") || null,
    doi,
    publication_date: pubDate,
    volume,
    issue,
    pages,
    language: languages.length ? textOf(languages[0]) : (langOf(titles[0]) || null),
    article_url: articleUrl,
    pdf_url: pdfUrl,
    section,
    // Полная запись Dublin Core дублировала остальные поля (аннотации на 2–3 языках и т.п.)
    // и занимала >60% базы — храним только то, что не разобрано в отдельные колонки.
    raw_metadata: {
      source: dc.source ?? null,
      date: dc.date ?? null,
      ...(dateFromIssue ? { date_from_issue: true, date_original: pubDateRaw || null } : {}),
      slim: true,
    },
    updated_at: new Date().toISOString(),
  };
  row.metadata_quality = toMetadataQuality(row);
  return row;
}

async function fetchOaiPage(
  endpoint: string,
  params: Record<string, string>,
  browserUserAgent = false,
): Promise<Record<string, unknown>> {
  const url = new URL(endpoint);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url.toString(), {
    headers: { "User-Agent": browserUserAgent ? BROWSER_USER_AGENT : USER_AGENT },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`OAI request failed: ${res.status} ${res.statusText}`);
  const xml = await res.text();
  const parsed = parser.parse(xml);
  const root = parsed["OAI-PMH"];
  if (!root) throw new Error("Unexpected OAI-PMH response shape");
  if (root.error) {
    const err = root.error;
    const code = typeof err === "object" ? err["@_code"] : "unknown";
    const msg = typeof err === "object" ? err["#text"] : String(err);
    // noRecordsMatch — штатный ответ инкрементального харвеста, если с `from` ничего не менялось.
    if (code === "noRecordsMatch") return { ListRecords: { record: [] } };
    throw new OaiError(String(code), `OAI-PMH error [${code}]: ${msg}`);
  }
  return root;
}

class OaiError extends Error {
  constructor(public code: string, message: string) {
    super(message);
  }
}

// Журналы без OAI-PMH, но с DOI в Crossref (crawler_type = 'crossref'): сайт на WordPress
// («Фармация Казахстана») или у внешнего издателя (WKRMJ — Wolters Kluwer). Статьи берутся
// из Crossref REST API по ISSN журнала, повторно — только обновлённые с last_crawled_at.
const CROSSREF_ROWS = 200;

function crossrefDate(work: Record<string, unknown>): string | null {
  for (const key of ["published-print", "published-online", "issued"]) {
    const parts = ((work[key] as { "date-parts"?: number[][] } | undefined)?.["date-parts"] ?? [])[0];
    if (parts?.[0]) {
      const [y, m = 1, d = 1] = parts;
      return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }
  }
  return null;
}

function crossrefToArticleRow(journalId: string, work: Record<string, unknown>) {
  const doi = String(work.DOI ?? "").toLowerCase();
  if (!doi) return null;
  const first = (v: unknown) => (Array.isArray(v) ? String(v[0] ?? "") : "").replace(/\s+/g, " ").trim();
  const authors = toArray(work.author as Record<string, string>[])
    .map((a) => [a.family, a.given].filter(Boolean).join(", ") || a.name || "")
    .filter(Boolean)
    .join("; ");
  // Аннотация в JATS: заголовки разделов («Background:») оставляем текстом, теги убираем.
  const abstract = String(work.abstract ?? "")
    .replace(/<jats:title>\s*A\s*<jats:sc>BSTRACT<\/jats:sc>\s*<\/jats:title>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const links = toArray(work.link as { URL: string; "content-type"?: string }[]);
  const row: Record<string, unknown> = {
    journal_id: journalId,
    oai_identifier: `crossref:${doi}`,
    // У «Фармации Казахстана» title — английский перевод, оригинал — в original-title.
    title: first(work["original-title"]) || first(work.title) || "(без названия)",
    authors: authors || null,
    abstract: abstract || null,
    keywords: toArray(work.subject as string[]).join("; ") || null,
    doi,
    publication_date: crossrefDate(work),
    volume: (work.volume as string) ?? null,
    issue: (work.issue as string) ?? null,
    pages: (work.page as string) ?? null,
    language: (work.language as string) ?? null,
    article_url: (work.resource as { primary?: { URL?: string } } | undefined)?.primary?.URL ?? `https://doi.org/${doi}`,
    pdf_url: links.find((l) => l["content-type"] === "application/pdf")?.URL ?? null,
    section: null,
    raw_metadata: { source: "crossref", title_en: first(work.title) || null, slim: true },
    updated_at: new Date().toISOString(),
  };
  row.metadata_quality = toMetadataQuality(row);
  return row;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function harvestCrossref(supabase: any, journal: Journal, deadline: number) {
  const issn = journal.issn_online || journal.issn_print;
  if (!issn) return { journal: journal.name, skipped: "no issn" };

  let upserted = 0;
  let pages = 0;
  let cursor = "*";
  const filter = journal.last_crawled_at
    ? `&filter=from-update-date:${new Date(Date.parse(journal.last_crawled_at) - 86_400_000).toISOString().slice(0, 10)}`
    : "";

  try {
    while (true) {
      // Курсор Crossref живёт ~5 минут, сохранять его между вызовами нет смысла: если не
      // успели, журнал пройдётся заново в следующий раз (upsert идемпотентен).
      if (Date.now() > deadline) return { journal: journal.name, pages, upserted, partial: true };
      pages++;
      const url = `https://api.crossref.org/journals/${encodeURIComponent(issn)}/works?rows=${CROSSREF_ROWS}&cursor=${encodeURIComponent(cursor)}${filter}`;
      const res = await fetch(url, {
        headers: { "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`Crossref request failed: ${res.status} ${res.statusText}`);
      const message = (await res.json()).message as { items: Record<string, unknown>[]; "next-cursor"?: string };

      const rows = message.items
        .map((w) => crossrefToArticleRow(journal.id, w))
        .filter((r): r is Record<string, unknown> => r !== null);
      if (rows.length > 0) {
        const { error } = await supabase
          .from("articles")
          .upsert(rows, { onConflict: "journal_id,oai_identifier" });
        if (error) throw new Error(`Upsert failed for ${journal.name}: ${error.message}`);
        upserted += rows.length;
      }
      // Страница может прийти неполной и не в конце выдачи (так было с «Фармацией
      // Казахстана»: 120 из 945 на первой странице), поэтому конец — только пустая страница.
      if (message.items.length === 0 || !message["next-cursor"]) break;
      cursor = message["next-cursor"];
    }
  } catch (e) {
    const message = String(e instanceof Error ? e.message : e);
    await supabase
      .from("journals")
      .update({ harvest_error: message, harvest_error_at: new Date().toISOString() })
      .eq("id", journal.id);
    return { journal: journal.name, pages, upserted, error: message };
  }

  await supabase
    .from("journals")
    .update({ last_crawled_at: new Date().toISOString(), harvest_error: null, harvest_error_at: null })
    .eq("id", journal.id);
  return { journal: journal.name, pages, upserted };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function harvestJournal(supabase: any, journal: Journal, deadline: number) {
  if (journal.crawler_type === "crossref") return harvestCrossref(supabase, journal, deadline);
  if (!journal.oai_endpoint) return { journal: journal.name, skipped: "no oai_endpoint" };

  let upserted = 0;
  let pages = 0;
  let restarted = false;
  let resumptionToken: string | null = journal.harvest_resumption_token;
  const baseParams: Record<string, string> = { verb: "ListRecords", metadataPrefix: "oai_dc" };
  if (journal.last_crawled_at) {
    const from = new Date(journal.last_crawled_at);
    from.setDate(from.getDate() - 1); // буфер в 1 день на пересечение
    baseParams.from = from.toISOString().slice(0, 10);
  }

  try {
    while (true) {
      if (Date.now() > deadline) {
        // Не успели — сохраняем позицию, следующий вызов продолжит с неё.
        await supabase
          .from("journals")
          .update({ harvest_resumption_token: resumptionToken, harvest_error: null })
          .eq("id", journal.id);
        return { journal: journal.name, pages, upserted, partial: true };
      }
      pages++;
      const params = resumptionToken
        ? { verb: "ListRecords", resumptionToken }
        : baseParams;

      let root: Record<string, unknown>;
      try {
        root = await fetchOaiPage(journal.oai_endpoint, params, journal.oai_browser_user_agent);
      } catch (e) {
        // Сохранённый токен протух (сайт хранит их ограниченное время) — начинаем журнал
        // заново в этом же вызове, а не уходим в ошибку на REFRESH_AFTER_HOURS.
        // Повторный upsert уже собранных записей безопасен (onConflict).
        if (e instanceof OaiError && e.code === "badResumptionToken" && resumptionToken && !restarted) {
          restarted = true;
          resumptionToken = null;
          continue;
        }
        throw e;
      }
      const listRecords = root.ListRecords as Record<string, unknown> | undefined;
      if (!listRecords) break;

      const records = toArray(listRecords.record) as Record<string, unknown>[];
      const rows = records
        .map((r) => recordToArticleRow(journal.id, r))
        .filter((r): r is Record<string, unknown> => r !== null && Boolean(r.oai_identifier));

      if (rows.length > 0) {
        const { error } = await supabase
          .from("articles")
          .upsert(rows, { onConflict: "journal_id,oai_identifier" });
        if (error) throw new Error(`Upsert failed for ${journal.name}: ${error.message}`);
        upserted += rows.length;
      }

      const rt = listRecords.resumptionToken;
      const rtText = rt && typeof rt === "object" ? textOf(rt) : (typeof rt === "string" ? rt : "");
      if (!rtText) break;
      resumptionToken = rtText;
    }
  } catch (e) {
    const message = String(e instanceof Error ? e.message : e);
    // Протухший токен — сбрасываем, чтобы следующий вызов начал журнал заново.
    const dropToken = e instanceof OaiError && e.code === "badResumptionToken";
    await supabase
      .from("journals")
      .update({
        harvest_error: message,
        harvest_error_at: new Date().toISOString(),
        ...(dropToken ? { harvest_resumption_token: null } : {}),
      })
      .eq("id", journal.id);
    return { journal: journal.name, pages, upserted, restarted, error: message };
  }

  await supabase
    .from("journals")
    .update({
      last_crawled_at: new Date().toISOString(),
      harvest_resumption_token: null,
      harvest_error: null,
      harvest_error_at: null,
    })
    .eq("id", journal.id);

  return { journal: journal.name, pages, upserted, restarted };
}

export default {
  fetch: withSupabase({ auth: ["secret"] }, async (_req, ctx) => {
    if (ctx.authMode !== "secret") {
      return Response.json({ error: "This endpoint requires the service_role key." }, { status: 401 });
    }

    const deadline = Date.now() + TIME_BUDGET_MS;
    const staleBefore = new Date(Date.now() - REFRESH_AFTER_HOURS * 3600_000).toISOString();
    const supabase = ctx.supabaseAdmin;
    const { data: journals, error } = await supabase
      .from("journals")
      .select("id,name,oai_endpoint,crawler_type,issn_print,issn_online,last_crawled_at,harvest_resumption_token,oai_browser_user_agent,harvest_error_at")
      .eq("is_active", true)
      .or("oai_endpoint.not.is.null,crawler_type.eq.crossref")
      .or(`harvest_resumption_token.not.is.null,last_crawled_at.is.null,last_crawled_at.lt."${staleBefore}"`)
      .order("last_crawled_at", { ascending: true, nullsFirst: true });

    if (error) return Response.json({ error: error.message }, { status: 500 });

    // Журналы с ошибкой не дёргаем чаще раза в REFRESH_AFTER_HOURS, чтобы мёртвые сайты
    // не съедали бюджет каждого запуска.
    const queue = ((journals ?? []) as (Journal & { harvest_error_at: string | null })[])
      .filter((j) => !j.harvest_error_at || new Date(j.harvest_error_at).getTime() < Date.parse(staleBefore))
      .sort((a, b) => Number(Boolean(b.harvest_resumption_token)) - Number(Boolean(a.harvest_resumption_token)));
    const due = queue.length;

    const results: unknown[] = [];
    const worker = async () => {
      while (queue.length > 0 && Date.now() < deadline) {
        results.push(await harvestJournal(supabase, queue.shift()!, deadline));
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));

    return Response.json({ ranAt: new Date().toISOString(), due, remaining: queue.length, results });
  }),
};
