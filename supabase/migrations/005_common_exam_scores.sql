create table public.common_exam_scores (
  exam smallint primary key check (exam between 0 and 50),
  correct smallint not null check (correct between 0 and 20),
  wrong smallint not null check (wrong between 0 and 20 - correct),
  updated bigint not null check (updated > 0)
);
alter table public.common_exam_scores enable row level security;
revoke all on public.common_exam_scores from public, anon, authenticated;
grant select, insert, update on public.common_exam_scores to anon;
create policy read_scores on public.common_exam_scores for select to anon using (true);
create policy add_scores on public.common_exam_scores for insert to anon with check (true);
create policy repeat_scores on public.common_exam_scores for update to anon using (true) with check (true);
