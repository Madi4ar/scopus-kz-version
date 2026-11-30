// Хелперы форматирования, общие с public/js/app.js (там они продублированы для клиента).

export function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

export const koksnvoLabel = (n: number) => (n === 4 ? 'Журналы ВСУЗов' : `Список ${n}`);

export function initials(name: string) {
  const clean = name.replace(/[^\p{L}\s,]/gu, ' ').split(/[\s,]+/).filter(Boolean);
  return ((clean[0] || '?')[0] + (clean[1] ? clean[1][0] : '')).toUpperCase();
}

export function hIndex(counts: number[]) {
  const sorted = [...counts].sort((a, b) => b - a);
  let h = 0;
  while (h < sorted.length && sorted[h] >= h + 1) h++;
  return h;
}

export const year = (date?: string | null) => (date ? date.slice(0, 4) : null);

export const articleHref = (a: { article_url?: string | null; doi?: string | null }) =>
  a.article_url || (a.doi ? `https://doi.org/${a.doi}` : null);

// Обрезка для meta description: по границе слова, не длиннее max символов.
export function clip(text: string, max = 160) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return t.slice(0, t.lastIndexOf(' ', max - 1)).replace(/[,;:.\s]+$/, '') + '…';
}
