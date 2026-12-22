-- 예시 데이터 한 번에 지우기
--
-- 예시 기기 ID가 붙은 정산만 지운다. 진짜 정산은 건드리지 않는다.
-- 차수(rounds)는 정산이 지워질 때 함께 지워진다 (on delete cascade).
-- /drafts/seed 의 예시 상태에서 "정산하기"로 만든 정산도 같은 기기 ID라서 함께 지워진다.
-- 되돌릴 수 없지만, insert_examples.sql을 다시 실행하면 예시는 또 넣을 수 있다.

delete from public.settlements
where device_id = '00000000-0000-4000-8000-00000000e5a1';

-- 확인: 0이 나오면 다 지워진 것이다
select count(*) as left_examples
from public.settlements
where device_id = '00000000-0000-4000-8000-00000000e5a1';
