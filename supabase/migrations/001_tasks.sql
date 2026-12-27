create table public.tasks (
 id uuid primary key,
 owner uuid not null references auth.users on delete cascade,
 title text not null,
 day date not null,
 kind text not null,
 done boolean not null,
 updated bigint not null
);
alter table public.tasks enable row level security;
create policy personal on public.tasks for all to authenticated
using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
create index tasks_owner_id on public.tasks(owner, id);
revoke all on public.tasks from anon, authenticated;
grant select,insert,update on public.tasks to authenticated;
create function public.keep_latest() returns trigger language plpgsql set search_path = '' as $$
begin
 if new.updated <= old.updated then return null; end if;
 return new;
end $$;
create trigger latest before update on public.tasks for each row execute function public.keep_latest();
