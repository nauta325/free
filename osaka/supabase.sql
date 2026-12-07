-- Supabase SQL Editor에 붙여넣고 실행
create table if not exists trips (
  code text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

alter table trips enable row level security;

-- 가족용 간단 정책: 여행 코드를 아는 사람은 읽기/쓰기 가능
create policy "anyone read"   on trips for select using (true);
create policy "anyone insert" on trips for insert with check (true);
create policy "anyone update" on trips for update using (true);

-- 실시간 동기화 켜기
alter publication supabase_realtime add table trips;
