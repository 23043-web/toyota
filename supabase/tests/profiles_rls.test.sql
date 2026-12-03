-- Row Level Security tests for public.profiles.
-- Runs inside a transaction that is rolled back: it leaves no data behind.
-- Usage: npx supabase db query --remote -f supabase/tests/profiles_rls.test.sql
-- Any failed assertion raises an exception whose message starts with the test id.

begin;

-- Fixtures: three users; the sign-up trigger must create their profiles.
insert into auth.users (id, aud, role, email, raw_user_meta_data, created_at, updated_at)
values
  ('00000000-0000-4000-8000-0000000000a1', 'authenticated', 'authenticated', 'rls-admin@test.invalid',
   '{"full_name": "  Admin Test  "}', now(), now()),
  ('00000000-0000-4000-8000-0000000000b2', 'authenticated', 'authenticated', 'rls-member@test.invalid',
   '{"full_name": "   "}', now(), now()),
  ('00000000-0000-4000-8000-0000000000c3', 'authenticated', 'authenticated', 'rls-other@test.invalid',
   jsonb_build_object('full_name', repeat('x', 300)), now(), now());

do $$
begin
  if (select count(*) from public.profiles
      where id in ('00000000-0000-4000-8000-0000000000a1',
                   '00000000-0000-4000-8000-0000000000b2',
                   '00000000-0000-4000-8000-0000000000c3')) <> 3 then
    raise exception 'T01 FAIL: sign-up trigger did not create the profiles';
  end if;
  if (select role from public.profiles where id = '00000000-0000-4000-8000-0000000000b2') <> 'member' then
    raise exception 'T02 FAIL: default role is not member';
  end if;
  if (select full_name from public.profiles where id = '00000000-0000-4000-8000-0000000000a1') <> 'Admin Test' then
    raise exception 'T03 FAIL: full name is not trimmed';
  end if;
  if (select full_name from public.profiles where id = '00000000-0000-4000-8000-0000000000b2') is not null then
    raise exception 'T04 FAIL: blank full name is not stored as null';
  end if;
  if (select char_length(full_name) from public.profiles where id = '00000000-0000-4000-8000-0000000000c3') <> 120 then
    raise exception 'T05 FAIL: oversized full name was not truncated to 120 characters';
  end if;
end $$;

-- Trusted backend role (database owner) appoints the first administrator.
update public.profiles set role = 'admin' where id = '00000000-0000-4000-8000-0000000000a1';

-- ===== Acting as the member =====
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-4000-8000-0000000000b2", "role": "authenticated"}', true);

do $$
begin
  if (select count(*) from public.profiles) <> 1 then
    raise exception 'T06 FAIL: a member can read profiles other than their own';
  end if;

  begin
    update public.profiles set role = 'admin' where id = '00000000-0000-4000-8000-0000000000b2';
    raise exception 'T07 FAIL: a member promoted themselves to admin';
  exception when insufficient_privilege then null;
  end;

  update public.profiles set full_name = 'Membre' where id = '00000000-0000-4000-8000-0000000000b2';
  if not found then
    raise exception 'T08 FAIL: a member cannot update their own name';
  end if;

  update public.profiles set full_name = 'pirate' where id = '00000000-0000-4000-8000-0000000000c3';
  if found then
    raise exception 'T09 FAIL: a member updated another user''s profile';
  end if;

  begin
    insert into public.profiles (id) values (gen_random_uuid());
    raise exception 'T10 FAIL: a member inserted a profile directly';
  exception when insufficient_privilege then null;
  end;

  delete from public.profiles where id = '00000000-0000-4000-8000-0000000000b2';
  if found then
    raise exception 'T11 FAIL: a member deleted a profile';
  end if;
end $$;

-- ===== Acting as the administrator =====
select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-4000-8000-0000000000a1", "role": "authenticated"}', true);

do $$
begin
  if (select count(*) from public.profiles
      where id in ('00000000-0000-4000-8000-0000000000a1',
                   '00000000-0000-4000-8000-0000000000b2',
                   '00000000-0000-4000-8000-0000000000c3')) <> 3 then
    raise exception 'T12 FAIL: an admin cannot read every profile';
  end if;

  update public.profiles set role = 'admin' where id = '00000000-0000-4000-8000-0000000000c3';
  if not found then
    raise exception 'T13 FAIL: an admin cannot change a role';
  end if;

  begin
    update public.profiles set created_at = now() - interval '1 day'
    where id = '00000000-0000-4000-8000-0000000000c3';
    raise exception 'T14 FAIL: created_at is mutable';
  exception when insufficient_privilege then null;
  end;
end $$;

-- ===== Acting as an anonymous visitor =====
reset role;
set local role anon;
select set_config('request.jwt.claims', '{"role": "anon"}', true);

do $$
begin
  begin
    perform 1 from public.profiles;
    raise exception 'T15 FAIL: anonymous visitors can query profiles';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;
select 'ALL 15 PROFILE RLS TESTS PASSED' as result;

rollback;
