-- S8. 링크를 열어 내 금액과 근거를 확인한다 (docs/slices.md, decisions.md D4)
--
-- "링크 열람 수": 링크 페이지가 열릴 때마다 1씩 오른다. 참석자가 근거를 열어 보는지 확인한다.
-- 여러 사람이 동시에 열어도 숫자가 빠지지 않도록, 서버가 이 함수로 한 번에 1을 더한다.
-- 권한은 S6과 같다: 브라우저는 못 읽고 못 쓴다. 서버(service_role)만 부를 수 있다.

alter table public.settlements
  add column view_count int not null default 0;

create or replace function public.increment_view(p_slug text)
returns void
language sql
set search_path = ''
as $$
  update public.settlements
     set view_count = view_count + 1
   where public_slug = p_slug;
$$;

revoke execute on function public.increment_view(text) from public, anon, authenticated;
grant  execute on function public.increment_view(text) to service_role;
