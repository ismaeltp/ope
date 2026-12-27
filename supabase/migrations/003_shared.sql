create table public.shared_tasks (
 id uuid primary key,
 owner text not null check (owner='shared'),
 title text not null check (char_length(title) between 1 and 500),
 day date not null,
 kind text not null check (char_length(kind) between 1 and 64),
 done boolean not null,
 updated bigint not null
);
alter table public.shared_tasks enable row level security;
revoke all on public.shared_tasks from public, anon, authenticated;
grant select,insert,update on public.shared_tasks to anon;
create policy read_agenda on public.shared_tasks for select to anon using (true);
create policy add_activity on public.shared_tasks for insert to anon with check (owner='shared' and updated between 0 and extract(epoch from now())*1000+300000);
create policy mark_activity on public.shared_tasks for update to anon using (owner='shared') with check (owner='shared' and updated between 0 and extract(epoch from now())*1000+300000);
create function public.only_mark_activity() returns trigger language plpgsql set search_path='' as $$
begin
 if new.updated <= old.updated then return null; end if;
 if (new.id,new.title,new.day,new.kind,new.owner) is distinct from (old.id,old.title,old.day,old.kind,old.owner) then raise exception 'Only completion may change'; end if;
 return new;
end $$;
create trigger shared_latest before update on public.shared_tasks for each row execute function public.only_mark_activity();
