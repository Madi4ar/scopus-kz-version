import { sb, rpc, cached } from './supabase';

const HOUR = 60 * 60 * 1000;

export interface AuthorArticle {
  id: string;
  title: string;
  authors: string | null;
  publication_date: string | null;
  doi: string | null;
  article_url: string | null;
  journal_id: string;
  journal_name: string;
  cited_by_count: number;
  cited_by_scopus_count: number;
  citing_years: number[];
}

export interface AuthorProfile {
  key: string;
  name: string;
  variants: string[];
  articles: AuthorArticle[];
  journals: { id: string; name: string; count: number }[];
  coauthors: { name: string; count: number }[];
}

export function getAuthor(key: string) {
  return cached(`author:${key}`, HOUR, async () => {
    const rows = await sb<{ article_id: string }[]>(
      `/rest/v1/article_authors?select=article_id&author_key=eq.${encodeURIComponent(key)}`,
    );
    if (!rows.length) return null;
    const ids = [...new Set(rows.map(r => r.article_id))];
    const p = await rpc<AuthorProfile>('author_profile_from', { p_ids: ids, p_key: key });
    return p?.articles?.length ? p : null;
  });
}

export interface Journal {
  id: string;
  name: string;
  publisher: string | null;
  base_url: string | null;
  platform: string | null;
  oai_endpoint: string | null;
  issn_print: string | null;
  issn_online: string | null;
  language: string | null;
  open_access: boolean | null;
  discipline: string | null;
  source_type: string | null;
  koksnvo_list: number | null;
  koksnvo_order: string | null;
  last_crawled_at: string | null;
  article_count: number;
}

export const getJournals = () => cached('journals', HOUR, () => rpc<Journal[]>('journal_profiles'));

export interface JournalArticle {
  id: string;
  title: string;
  authors: string | null;
  publication_date: string | null;
  volume: string | null;
  issue: string | null;
  doi: string | null;
  article_url: string | null;
  cited_by_count: number | null;
}

export const JOURNAL_PAGE_SIZE = 50;

export function getJournalArticles(id: string, page: number) {
  return cached(`journal:${id}:${page}`, HOUR, () =>
    sb<JournalArticle[]>(
      `/rest/v1/articles?select=id,title,authors,publication_date,volume,issue,doi,article_url,cited_by_count` +
        `&journal_id=eq.${id}&order=publication_date.desc.nullslast,id` +
        `&limit=${JOURNAL_PAGE_SIZE}&offset=${(page - 1) * JOURNAL_PAGE_SIZE}`,
    ),
  );
}

// Все ключи авторов. Без миграции sitemap_author_keys — постранично из article_authors
// (~200k строк, ~200 запросов), поэтому кэшируем на сутки.
export const getAuthorKeys = () =>
  cached('author-keys', 24 * HOUR, async () => {
    try {
      return await rpc<string[]>('sitemap_author_keys');
    } catch {
      const PAGE = 1000, PARALLEL = 10;
      const keys = new Set<string>();
      for (let off = 0; ; off += PAGE * PARALLEL) {
        const pages = await Promise.all(
          Array.from({ length: PARALLEL }, (_, i) =>
            sb<{ author_key: string }[]>(
              `/rest/v1/article_authors?select=author_key&order=author_key,article_id,position&limit=${PAGE}&offset=${off + i * PAGE}`,
            ),
          ),
        );
        pages.flat().forEach(r => keys.add(r.author_key));
        if (pages.some(p => p.length < PAGE)) break;
      }
      return [...keys].sort();
    }
  });
