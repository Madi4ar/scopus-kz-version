// Серверный доступ к Supabase через PostgREST. Ключ публичный (тот же, что в public/js/app.js),
// RLS разрешает anon только чтение — секретов на сервере не нужно.
const SUPABASE_URL = import.meta.env.SUPABASE_URL || 'https://umhkzeqlscfpkdrndrhl.supabase.co';
const SUPABASE_KEY = import.meta.env.SUPABASE_KEY || 'sb_publishable_WmU4DLFiqpWGyc_0VscZjQ_J_rb73nT';

export async function sb<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(SUPABASE_URL + path, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

export const rpc = <T = unknown>(fn: string, args: object = {}) =>
  sb<T>(`/rest/v1/rpc/${fn}`, { method: 'POST', body: JSON.stringify(args) });

// Простой кэш в памяти процесса: профили и sitemap не меняются чаще харвеста.
const cache = new Map<string, { at: number; value: unknown }>();

export async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as T;
  const value = await load();
  cache.set(key, { at: Date.now(), value });
  if (cache.size > 5000) cache.delete(cache.keys().next().value!);
  return value;
}
