-- S7. 대화방 글을 복사해 보낸다 (docs/slices.md, decisions.md D4)
--
-- "처음 보낸 시각": 대화방 글을 처음 복사·공유한 시각.
-- 비어 있으면 링크만 만들고 안 보낸 정산이다. PRD 핵심 지표 "보낸 정산 건수"를 센다.
-- 권한은 S6과 같다: 브라우저는 못 읽고 못 쓴다. 서버(service_role)만 채운다.

alter table public.settlements
  add column first_sent_at timestamptz;
