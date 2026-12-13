-- S6. 정산 링크를 만든다 (docs/slices.md, decisions.md D3, D4)
--
-- 표 2개: settlements(정산 1건), rounds(차수)
-- 권한: 두 표 모두 RLS를 켜고 공개 규칙을 만들지 않는다.
--       브라우저(anon, authenticated)는 직접 읽고 쓸 수 없고,
--       우리 서버만 Secret key(service_role)로 읽고 쓴다.
-- 계좌는 어떤 표에도 저장하지 않는다 (D2-3, D11).

create table public.settlements (
  id            uuid primary key default gen_random_uuid(),
  public_slug   text not null unique,              -- 링크 주소의 무작위 값 (추측 불가)
  edit_key_hash text not null,                     -- 수정 키를 알아볼 수 없게 바꾼 값 (원래 키는 휴대폰에만)
  device_id     uuid not null,                     -- D4: 같은 결제 담당자가 다시 썼는지
  title         text not null default '' check (char_length(title) <= 50),
  members       text[] not null check (cardinality(members) between 1 and 30), -- members[1] = 정산을 적는 사람
  rounding      text not null check (rounding in ('up', 'down')),              -- D10
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table public.rounds (
  id            uuid primary key default gen_random_uuid(),
  settlement_id uuid not null references public.settlements(id) on delete cascade,
  position      int  not null check (position between 1 and 10),             -- 1차, 2차 …
  amount        int  not null check (amount between 1 and 10000000),         -- D8: 1원~1,000만 원
  memo          text not null default '' check (char_length(memo) <= 50),
  attendees     text[] not null check (cardinality(attendees) >= 1),
  payer         text not null,                                               -- D13: 지금은 늘 정산을 적는 사람
  unique (settlement_id, position)
);

create index rounds_settlement_id_idx on public.rounds (settlement_id);

-- 권한: RLS 켜기 + 공개 규칙 없음 + 브라우저 역할의 권한 회수
alter table public.settlements enable row level security;
alter table public.rounds      enable row level security;

revoke all on public.settlements from anon, authenticated;
revoke all on public.rounds      from anon, authenticated;

-- 정산 1줄과 차수 여러 줄을 "한 번에" 저장한다 (하나라도 실패하면 모두 취소)
create or replace function public.create_settlement(p_settlement jsonb, p_rounds jsonb)
returns text
language plpgsql
set search_path = ''
as $$
declare
  v_id uuid;
begin
  insert into public.settlements (public_slug, edit_key_hash, device_id, title, members, rounding)
  values (
    p_settlement->>'public_slug',
    p_settlement->>'edit_key_hash',
    (p_settlement->>'device_id')::uuid,
    p_settlement->>'title',
    array(select jsonb_array_elements_text(p_settlement->'members')),
    p_settlement->>'rounding'
  )
  returning id into v_id;

  insert into public.rounds (settlement_id, position, amount, memo, attendees, payer)
  select
    v_id,
    (r->>'position')::int,
    (r->>'amount')::int,
    r->>'memo',
    array(select jsonb_array_elements_text(r->'attendees')),
    r->>'payer'
  from jsonb_array_elements(p_rounds) as r;

  return p_settlement->>'public_slug';
end;
$$;

-- 이 함수도 서버(service_role)만 부를 수 있다
revoke execute on function public.create_settlement(jsonb, jsonb) from public, anon, authenticated;
grant  execute on function public.create_settlement(jsonb, jsonb) to service_role;
