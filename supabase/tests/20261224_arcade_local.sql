-- Local synthetic test for the arcade migration. Never run on Supabase: it creates roles and an auth stub.
\set ON_ERROR_STOP on
do $$begin if current_database()<>'aimade_arcade_qa' then raise exception 'Local arcade QA only';end if;end$$;
do $$begin create role anon;exception when duplicate_object then null;end$$;
do $$begin create role authenticated;exception when duplicate_object then null;end$$;
create schema auth;create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('test.uid',true),'')::uuid$$;grant usage on schema auth to anon,authenticated;
create table public.admins(user_id uuid primary key);insert into public.admins values('00000000-0000-4000-8000-000000000001');
create schema aimade_internal;
\ir ../migrations/20261224_arcade_scores_and_traffic.sql
create function public.fails(q text,want text) returns text language plpgsql as $$begin execute q;raise exception 'NOT_REJECTED: %',q;exception when others then if sqlerrm not like '%'||want||'%' then raise exception 'expected % for % but got %',want,q,sqlerrm;end if;return 'ok '||want;end$$;
grant execute on function public.fails(text,text) to anon,authenticated;
create table public.ids(k text primary key,id uuid);grant all on public.ids to anon,authenticated;
select set_config('request.headers','{"cf-connecting-ip":"203.0.113.7"}',false);
set role anon;
select public.fails('select * from aimade_internal.arcade_scores','permission denied');
select public.fails('select public.arcade_admin()','permission denied');
select public.fails('select public.arcade_hide(1,true)','permission denied');
select public.fails($$select public.arcade_start('nope')$$,'arcade_game');
select public.arcade_visit('home');select public.arcade_visit('tram');select public.arcade_visit('<x>');
insert into ids values('a',public.arcade_start('tram')),('b',public.arcade_start('tram')),('c',public.arcade_start('tram')),('d',public.arcade_start('tram')),('old',public.arcade_start('tram'));
select public.fails(format('select public.arcade_submit(%L,gen_random_uuid(),%L,500)',(select id from ids where k='a'),'Mika'),'arcade_score');
reset role;
update aimade_internal.arcade_rounds set started_at=now()-interval '60 seconds' where id in(select id from ids);
update aimade_internal.arcade_rounds set started_at=now()-interval '4 hours' where id=(select id from ids where k='old');
set role anon;
select public.fails(format('select public.arcade_submit(%L,gen_random_uuid(),%L,5)',(select id from ids where k='old'),'Mika'),'arcade_round');
select public.fails(format('select public.arcade_submit(%L,gen_random_uuid(),%L,5)',(select id from ids where k='a'),n),'arcade_name') from unnest(array['','<b>','91234567','a.com','AI Made','abcdefghijklm','管理員','  ']) n;
do $$declare r jsonb;a uuid:=(select id from ids where k='a');begin
  r:=public.arcade_submit(a,'00000000-0000-4000-8000-0000000000a1','阿樂',40);assert r='{"rank":1,"best":40}',r::text;
  r:=public.arcade_submit((select id from ids where k='b'),'00000000-0000-4000-8000-0000000000b1','Mika 2',55);assert r='{"rank":1,"best":55}',r::text;
  r:=public.arcade_submit((select id from ids where k='c'),'00000000-0000-4000-8000-0000000000a1','阿樂',12);assert r='{"rank":2,"best":40}','lower score keeps best: '||r::text;
  r:=public.arcade_board('tram');assert jsonb_array_length(r->'week')=2 and r#>>'{week,0,name}'='Mika 2' and r#>>'{all,1,score}'='40',r::text;
  assert r::text not like '%0000000000a1%','player id leaked';
  r:=public.arcade_totals();assert r->>'plays'='5' and r->>'views'='2' and r->>'visitors'='1' and r#>>'{tops,tram,score}'='55',r::text;
end$$;
select public.fails(format('select public.arcade_submit(%L,gen_random_uuid(),%L,5)',(select id from ids where k='a'),'Mika'),'arcade_round');
reset role;set role authenticated;select set_config('test.uid','00000000-0000-4000-8000-000000000002',false);
select public.fails('select public.arcade_admin()','Administrator required');select public.fails('select public.arcade_hide(1,true)','Administrator required');
select set_config('test.uid','00000000-0000-4000-8000-000000000001',false);
do $$declare r jsonb:=public.arcade_admin();begin assert jsonb_array_length(r->'days')=1 and r#>>'{games,tram}'='5' and jsonb_array_length(r->'scores')=2,r::text;
  perform public.arcade_hide((select (x->>'id')::bigint from jsonb_array_elements(r->'scores') x where x->>'name'='Mika 2'),true);
  assert public.arcade_board('tram')#>>'{week,0,name}'='阿樂','hidden name still shown';end$$;
reset role;set role anon;
do $$begin perform public.arcade_submit((select id from ids where k='d'),'00000000-0000-4000-8000-0000000000b1','Mika 3',60);assert public.arcade_board('tram')::text not like '%Mika%','hidden player returned';end$$;
do $$declare i int;begin for i in 1..295 loop perform public.arcade_start('doors');end loop;end$$;
select public.fails($$select public.arcade_start('doors')$$,'arcade_rate');
select set_config('request.headers','{"cf-connecting-ip":"203.0.113.8"}',false);select public.arcade_start('doors') is not null other_visitor_ok;
select set_config('request.headers','',false);select public.arcade_visit('home');
reset role;
do $$begin assert not exists(select 1 from aimade_internal.arcade_limits where visitor like '%203.0%'),'raw address stored';
  assert (public.arcade_totals()->>'visitors')='1','no-address visit counted as a visitor';
  update aimade_internal.arcade_salt set day=day-1;update aimade_internal.arcade_limits set day=day-1;update aimade_internal.arcade_rounds set started_at=started_at-interval '2 days';
  perform set_config('request.headers','{"cf-connecting-ip":"203.0.113.7"}',false);perform public.arcade_visit('home');
  assert (select count(*) from aimade_internal.arcade_salt)=1 and (select count(*) from aimade_internal.arcade_rounds)=0 and not exists(select 1 from aimade_internal.arcade_limits where day<aimade_internal.arcade_today()),'daily purge';end$$;
\ir ../migrations/20261225_arcade_live_numbers.sql
set role anon;
select public.fails('select * from aimade_internal.arcade_online','permission denied');
do $$declare r jsonb;i int;begin
  perform public.arcade_ping('home','00000000-0000-4000-8000-0000000000e1');perform public.arcade_ping('tram','00000000-0000-4000-8000-0000000000e1');perform public.arcade_ping('drip','00000000-0000-4000-8000-0000000000e2');perform public.arcade_ping('<x>',gen_random_uuid());
  r:=public.arcade_totals();assert r->>'online'='2' and r#>>'{games,tram,online}'='1' and r#>>'{games,tram,plays}'='5' and r#>>'{games,neon,plays}'='0' and r->>'today'='2',r::text;
  for i in 1..40 loop perform public.arcade_ping('neon',gen_random_uuid());end loop;
  assert public.arcade_totals()->>'online'='20','one address passed the crowd limit';end$$;
reset role;update aimade_internal.arcade_online set seen_at=now()-interval '3 minutes';
do $$begin assert public.arcade_totals()->>'online'='0','quiet tabs still online';update aimade_internal.arcade_online set seen_at=now()-interval '6 minutes';perform public.arcade_ping('home',gen_random_uuid());assert (select count(*) from aimade_internal.arcade_online)=1,'quiet tabs kept';end$$;
select 'ARCADE_LOCAL_TEST_PASSED' result;
