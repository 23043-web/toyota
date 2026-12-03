-- The previous guard rejected every role change made without an admin session,
-- including changes made by the database owner, so the first administrator
-- could never be appointed. Only end-user sessions (JWT role "authenticated")
-- must hold the admin role; trusted backend roles (database owner, service role)
-- may bootstrap and manage roles.

create or replace function public.guard_profile_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  is_end_user boolean := coalesce((select auth.role()), '') = 'authenticated';
begin
  if new.role is distinct from old.role and is_end_user and not public.is_admin() then
    raise exception 'Only administrators can change roles' using errcode = '42501';
  end if;
  if new.id is distinct from old.id or new.created_at is distinct from old.created_at then
    raise exception 'Profile identity fields are immutable' using errcode = '42501';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

revoke execute on function public.guard_profile_update() from public, anon, authenticated;
