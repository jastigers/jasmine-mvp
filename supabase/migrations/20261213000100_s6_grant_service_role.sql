-- S6 보충: 서버(service_role)에 표 권한 주기
--
-- 이 프로젝트는 새로 만든 표에 service_role 권한을 자동으로 주지 않는다.
-- 그래서 우리 서버(Secret key)도 "permission denied"로 막혔다.
-- 서버에만 권한을 준다. 브라우저(anon, authenticated)는 여전히 막혀 있다.

grant select, insert, update, delete on public.settlements to service_role;
grant select, insert, update, delete on public.rounds      to service_role;
