alter table public.shared_tasks add column deleted boolean not null default false;
create or replace function public.only_mark_activity() returns trigger language plpgsql set search_path='' as $$
begin
 if old.deleted then return null; end if;
 if new.id <> old.id then raise exception 'Immutable id'; end if;
 if new.deleted then
   new.title := 'Eliminada';
   new.kind := 'Eliminada';
   new.done := false;
   new.day := old.day;
   new.updated := greatest(new.updated,old.updated);
   return new;
 end if;
 if new.updated <= old.updated then return null; end if;
 if (new.title,new.day,new.kind,new.owner) is distinct from (old.title,old.day,old.kind,old.owner) then raise exception 'Only completion may change'; end if;
 return new;
end $$;
