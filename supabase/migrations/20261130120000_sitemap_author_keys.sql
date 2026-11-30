-- Ключи всех авторов для sitemap.xml сайта (страницы /author/<ключ>).
-- Отдаём одним массивом, а не строками: PostgREST режет табличный ответ до max-rows (1000).
-- distinct по article_authors_key_idx — index-only scan, укладывается в statement_timeout anon.

create or replace function sitemap_author_keys()
returns text[]
language sql
stable
as $$
  select coalesce(array_agg(k order by k), '{}')
  from (select distinct author_key as k from article_authors) s;
$$;

grant execute on function sitemap_author_keys() to anon, authenticated;
