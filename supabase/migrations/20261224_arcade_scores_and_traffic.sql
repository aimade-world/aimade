-- Leaderboards and traffic totals for the built-in games. Additive: no existing table, row, policy or grant changes.
-- All tables live in the unexposed aimade_internal schema. The browser reaches them only through the functions below.
begin;
set local lock_timeout='3s';
set local statement_timeout='20s';

-- A score is accepted only up to base + per_second * (seconds since the server issued the round).
create table aimade_internal.arcade_games(slug text primary key,base int not null,per_second numeric not null,hard_max int not null);
insert into aimade_internal.arcade_games values
  ('tram',3,2.5,2000),('fishball',1,0.9,2000),('drip',10,12,20000),('neon',1,0.8,500),('colour',0,34,500),('doors',3,2.5,5000);
create table aimade_internal.arcade_rounds(id uuid primary key default gen_random_uuid(),game text not null references aimade_internal.arcade_games,started_at timestamptz not null default now(),used boolean not null default false);
create index arcade_rounds_started on aimade_internal.arcade_rounds(started_at);
create table aimade_internal.arcade_scores(
  id bigint generated always as identity primary key,game text not null references aimade_internal.arcade_games,week date not null,
  player uuid not null,name text not null,score int not null check(score>0),played_at timestamptz not null default now(),hidden boolean not null default false,
  unique(game,week,player));
create index arcade_scores_rank on aimade_internal.arcade_scores(game,week,score desc) where not hidden;
create index arcade_scores_player on aimade_internal.arcade_scores(player);
create table aimade_internal.arcade_daily(day date not null,metric text not null,key text not null,n bigint not null default 0,primary key(day,metric,key));
-- Short-lived abuse data. An IP is only ever stored as a hash with a random salt that is replaced and deleted daily.
create table aimade_internal.arcade_salt(day date primary key,salt uuid not null default gen_random_uuid());
create table aimade_internal.arcade_limits(day date not null,visitor text not null,kind text not null,hour int not null,n int not null default 0,primary key(day,visitor,kind,hour));
do $$declare t text;begin
  foreach t in array array['arcade_games','arcade_rounds','arcade_scores','arcade_daily','arcade_salt','arcade_limits'] loop
    execute format('alter table aimade_internal.%I enable row level security',t);
    execute format('revoke all on aimade_internal.%I from public,anon,authenticated',t);
  end loop;
end$$;

create function aimade_internal.arcade_today() returns date language sql stable set search_path='' as $$select (now() at time zone 'Asia/Hong_Kong')::date$$;
create function aimade_internal.arcade_week() returns date language sql stable set search_path='' as $$select date_trunc('week',now() at time zone 'Asia/Hong_Kong')::date$$;
create function aimade_internal.arcade_visitor() returns text language plpgsql set search_path='' as $$
declare headers json;ip text;today date:=aimade_internal.arcade_today();secret uuid;
begin
  headers:=nullif(current_setting('request.headers',true),'')::json;
  ip:=coalesce(nullif(headers->>'cf-connecting-ip',''),nullif(trim(split_part(headers->>'x-forwarded-for',',',1)),''));
  if ip is null then return 'unknown';end if;
  insert into aimade_internal.arcade_salt(day) values(today) on conflict do nothing;
  if found then
    delete from aimade_internal.arcade_salt where day<today;
    delete from aimade_internal.arcade_limits where day<today;
    delete from aimade_internal.arcade_rounds where started_at<now()-interval '1 day';
  end if;
  select s.salt into secret from aimade_internal.arcade_salt s where s.day=today;
  return encode(sha256(convert_to(secret::text||ip,'UTF8')),'hex');
end$$;
-- Counts one call and says whether the caller is still inside the hourly limit. Callers without an address share a larger bucket.
create function aimade_internal.arcade_allow(p_visitor text,p_kind text,p_max int) returns boolean language plpgsql set search_path='' as $$
declare total int;
begin
  insert into aimade_internal.arcade_limits as l(day,visitor,kind,hour,n) values(aimade_internal.arcade_today(),p_visitor,p_kind,extract(hour from now())::int,1)
    on conflict(day,visitor,kind,hour) do update set n=l.n+1 where l.n<=p_max*50 returning n into total;
  return coalesce(total,2147483647)<=case when p_visitor='unknown' then p_max*20 else p_max end;
end$$;
create function aimade_internal.arcade_count(p_metric text,p_key text) returns void language sql set search_path='' as $$
  insert into aimade_internal.arcade_daily as d(day,metric,key,n) values(aimade_internal.arcade_today(),p_metric,p_key,1) on conflict(day,metric,key) do update set n=d.n+1$$;

create function public.arcade_visit(p_page text) returns void language plpgsql security definer set search_path='' as $$
declare v text;
begin
  if p_page is null or not(p_page in('home','work') or exists(select 1 from aimade_internal.arcade_games where slug=p_page)) then return;end if;
  v:=aimade_internal.arcade_visitor();
  if not aimade_internal.arcade_allow(v,'view',300) then return;end if;
  perform aimade_internal.arcade_count('view',p_page);
  -- First view of the day from this address. No address means no unique visitor is claimed.
  if v<>'unknown' then
    insert into aimade_internal.arcade_limits(day,visitor,kind,hour,n) values(aimade_internal.arcade_today(),v,'seen',0,1) on conflict do nothing;
    if found then perform aimade_internal.arcade_count('visitor','site');end if;
  end if;
end$$;

create function public.arcade_start(p_game text) returns uuid language plpgsql security definer set search_path='' as $$
declare round_id uuid;
begin
  if not exists(select 1 from aimade_internal.arcade_games where slug=p_game) then raise exception 'arcade_game';end if;
  if not aimade_internal.arcade_allow(aimade_internal.arcade_visitor(),'start',300) then raise exception 'arcade_rate';end if;
  insert into aimade_internal.arcade_rounds(game) values(p_game) returning id into round_id;
  perform aimade_internal.arcade_count('play',p_game);
  return round_id;
end$$;

create function public.arcade_submit(p_round uuid,p_player uuid,p_name text,p_score int) returns jsonb language plpgsql security definer set search_path='' as $$
declare r aimade_internal.arcade_rounds;g aimade_internal.arcade_games;label text;best int;place int;
begin
  if p_player is null then raise exception 'arcade_player';end if;
  if not aimade_internal.arcade_allow(aimade_internal.arcade_visitor(),'submit',120) then raise exception 'arcade_rate';end if;
  label:=regexp_replace(trim(coalesce(p_name,'')),'[[:space:]]+',' ','g');
  if char_length(label)>12 or label collate pg_catalog."und-x-icu" !~ '^[[:alnum:]][[:alnum:] _-]*$' or label ~ '[0-9]{6,}'
     or regexp_replace(lower(label),'[ _-]','','g') ~ '(aimade|admin|管理員|官方)' then raise exception 'arcade_name';end if;
  select * into r from aimade_internal.arcade_rounds where id=p_round for update;
  if not found or r.used or r.started_at<now()-interval '3 hours' then raise exception 'arcade_round';end if;
  select * into g from aimade_internal.arcade_games where slug=r.game;
  if p_score is null or p_score<1 or p_score>g.hard_max or p_score>g.base+g.per_second*extract(epoch from clock_timestamp()-r.started_at) then raise exception 'arcade_score';end if;
  update aimade_internal.arcade_rounds set used=true where id=r.id;
  insert into aimade_internal.arcade_scores as s(game,week,player,name,score,hidden)
    values(r.game,aimade_internal.arcade_week(),p_player,label,p_score,exists(select 1 from aimade_internal.arcade_scores h where h.player=p_player and h.hidden))
    on conflict(game,week,player) do update set name=excluded.name,score=greatest(s.score,excluded.score),played_at=case when excluded.score>s.score then now() else s.played_at end
    returning s.score into best;
  select 1+count(*) into place from aimade_internal.arcade_scores where game=r.game and week=aimade_internal.arcade_week() and not hidden and player<>p_player and score>best;
  return jsonb_build_object('rank',place,'best',best);
end$$;

create function public.arcade_board(p_game text) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object(
    'week',coalesce((select jsonb_agg(jsonb_build_object('name',t.name,'score',t.score) order by t.score desc,t.played_at) from
      (select name,score,played_at from aimade_internal.arcade_scores where game=p_game and week=aimade_internal.arcade_week() and not hidden order by score desc,played_at limit 10) t),'[]'::jsonb),
    'all',coalesce((select jsonb_agg(jsonb_build_object('name',t.name,'score',t.score) order by t.score desc,t.played_at) from
      (select * from (select distinct on(player) name,score,played_at from aimade_internal.arcade_scores where game=p_game and not hidden order by player,score desc,played_at) b order by score desc,played_at limit 10) t),'[]'::jsonb))$$;

create function public.arcade_totals() returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object(
    'plays',(select coalesce(sum(n),0) from aimade_internal.arcade_daily where metric='play'),
    'visitors',(select coalesce(sum(n),0) from aimade_internal.arcade_daily where metric='visitor'),
    'views',(select coalesce(sum(n),0) from aimade_internal.arcade_daily where metric='view'),
    'tops',coalesce((select jsonb_object_agg(t.game,jsonb_build_object('name',t.name,'score',t.score)) from
      (select distinct on(game) game,name,score from aimade_internal.arcade_scores where week=aimade_internal.arcade_week() and not hidden order by game,score desc,played_at) t),'{}'::jsonb))$$;

create function public.arcade_admin() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  if not exists(select 1 from public.admins where user_id=auth.uid()) then raise exception using errcode='42501',message='Administrator required';end if;
  return jsonb_build_object(
    'days',coalesce((select jsonb_agg(to_jsonb(d) order by d.day desc) from (select day,
        coalesce(sum(n) filter(where metric='visitor'),0) visitors,coalesce(sum(n) filter(where metric='view'),0) views,coalesce(sum(n) filter(where metric='play'),0) plays
      from aimade_internal.arcade_daily where day>aimade_internal.arcade_today()-14 group by day) d),'[]'::jsonb),
    'games',coalesce((select jsonb_object_agg(key,n) from (select key,sum(n) n from aimade_internal.arcade_daily where metric='play' group by key) p),'{}'::jsonb),
    'scores',coalesce((select jsonb_agg(to_jsonb(s) order by s.played_at desc) from (select id,game,name,score,played_at,hidden from aimade_internal.arcade_scores order by played_at desc limit 50) s),'[]'::jsonb));
end$$;
create function public.arcade_hide(p_id bigint,p_hidden boolean) returns void language plpgsql security definer set search_path='' as $$
begin
  if not exists(select 1 from public.admins where user_id=auth.uid()) then raise exception using errcode='42501',message='Administrator required';end if;
  -- Applies to every score of that player, so a new game or week does not bring the name back.
  update aimade_internal.arcade_scores set hidden=coalesce(p_hidden,true) where player=(select player from aimade_internal.arcade_scores where id=p_id);
end$$;

revoke all on function aimade_internal.arcade_today(),aimade_internal.arcade_week(),aimade_internal.arcade_visitor(),aimade_internal.arcade_allow(text,text,int),aimade_internal.arcade_count(text,text) from public,anon,authenticated;
revoke all on function public.arcade_visit(text),public.arcade_start(text),public.arcade_submit(uuid,uuid,text,int),public.arcade_board(text),public.arcade_totals(),public.arcade_admin(),public.arcade_hide(bigint,boolean) from public,anon,authenticated;
grant execute on function public.arcade_visit(text),public.arcade_start(text),public.arcade_submit(uuid,uuid,text,int),public.arcade_board(text),public.arcade_totals() to anon,authenticated;
grant execute on function public.arcade_admin(),public.arcade_hide(bigint,boolean) to authenticated;
commit;
