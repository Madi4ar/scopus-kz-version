// Порт SQL-функций author_skeleton / author_key (supabase/migrations/20261012140000_author_profiles.sql).
// Должен совпадать с ними побуквенно: по ключу ищутся строки article_authors.author_key.

const PAIRS: [string, string][] = [
  ['ж', 'zh'], ['х', 'kh'], ['һ', 'h'], ['ц', 'ts'], ['ч', 'ch'], ['ш', 'sh'], ['щ', 'sh'],
  ['ю', 'yu'], ['я', 'ya'], ['ё', 'e'], ['ә', 'a'],
];
const FROM = 'абвгғдезийкқлмнңоөпрстуұүфыіэäöüışğñ';
const TO = 'abvggdeziikklmnnooprstuuufyieaouisgn';
const STOP = new Set(['admin', 'anonim', 'anonimous', 'anonymous', 'author', 'editor']);

export function authorSkeleton(s: string | null | undefined): string {
  let t = (s || '').toLowerCase();
  for (const [a, b] of PAIRS) t = t.split(a).join(b);
  t = [...t].map(ch => { const i = FROM.indexOf(ch); return i >= 0 ? TO[i] : ch; }).join('');
  for (const [a, b] of [['kh', 'h'], ['zh', 'j'], ['w', 'v'], ['q', 'k'], ['x', 'ks'], ['y', 'i']]) t = t.split(a).join(b);
  return t.replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1').replace(/ie/g, 'e');
}

export function authorKey(raw: string | null | undefined): string | null {
  const n = (raw || '').replace(/\s+/g, ' ').replace(/ ,/g, ',').replace(/^ +| +$/g, '');
  if (!n) return null;
  let surname: string;
  let given = '';
  if (n.includes(',')) {
    surname = n.slice(0, n.indexOf(','));
    given = n.slice(n.indexOf(',') + 1);
  } else {
    const tokens = n.split(' ');
    const cnt = tokens.length;
    if (cnt === 1) surname = n;
    else if (/\.$/.test(tokens[0]) || [...tokens[0]].length <= 2) {
      surname = tokens[cnt - 1];
      given = tokens.slice(0, -1).join(' ');
    } else {
      surname = tokens[0];
      given = tokens.slice(1).join(' ');
    }
  }
  const sk = authorSkeleton(surname);
  if (sk.length < 2 || STOP.has(sk)) return null;
  return (sk + ' ' + authorSkeleton(given).slice(0, 1)).trimEnd();
}

// Ключ "ivanov i" ⇄ адрес /author/ivanov-i (в ключе только a-z и один пробел).
export const keyToSlug = (key: string) => key.replace(' ', '-');
export const slugToKey = (slug: string) => (/^[a-z]{2,}(-[a-z])?$/.test(slug) ? slug.replace('-', ' ') : null);

export function authorPath(name: string): string | null {
  const key = authorKey(name);
  return key ? `/author/${keyToSlug(key)}` : null;
}
