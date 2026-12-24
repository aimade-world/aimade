-- People online now, visitors today and rounds per game. Follows 20261224_arcade_scores_and_traffic.sql.
-- Adds one table and one function, and replaces arcade_totals() with a version that keeps its old fields.
begin;
set local lock_timeout='3s';
set local statement_timeout='20s';
-- One row per open tab, refreshed about once a minute and removed after five quiet minutes.
create table aimade_internal.arcade_online(session uuid primary key,visitor text not null,page text not null,seen_at timestamptz not null default now());
create index arcade_online_seen on aimade_internal.arcade_online(seen_at);
alter table aimade_internal.arcade_online enable row level security;
revoke all on aimade_internal.arcade_online from public,anon,authenticated;

create function public.arcade_ping(p_page text,p_session uuid) returns void language plpgsql security definer set search_path='' as $$
declare v text;
begin
  if p_session is null or p_page is null or not(p_page in('home','work') or exists(select 1 from aimade_internal.arcade_games where slug=p_page)) then return;end if;
  v:=aimade_internal.arcade_visitor();
  if not aimade_internal.arcade_allow(v,'ping',900) then return;end if;
  delete from aimade_internal.arcade_online where seen_at<now()-interval '5 minutes';
  update aimade_internal.arcade_online set page=p_page,seen_at=now(),visitor=v where session=p_session;
  if found then return;end if;
  -- One address cannot pretend to be a crowd.
  if (select count(*) from aimade_internal.arcade_online where visitor=v)>=(case when v='unknown' then 200 else 20 end) then return;end if;
  insert into aimade_internal.arcade_online(session,visitor,page) values(p_session,v,p_page) on conflict do nothing;
end$$;

create or replace function public.arcade_totals() returns jsonb language sql stable security definer set search_path='' as $$
  with live as (select page,count(*) n from aimade_internal.arcade_online where seen_at>now()-interval '130 seconds' group by page),
    plays as (select key,sum(n) n from aimade_internal.arcade_daily where metric='play' group by key)
  select jsonb_build_object(
    'plays',(select coalesce(sum(n),0) from plays),
    'visitors',(select coalesce(sum(n),0) from aimade_internal.arcade_daily where metric='visitor'),
    'views',(select coalesce(sum(n),0) from aimade_internal.arcade_daily where metric='view'),
    'today',(select coalesce(sum(n),0) from aimade_internal.arcade_daily where metric='visitor' and day=aimade_internal.arcade_today()),
    'online',(select coalesce(sum(n),0) from live),
    'games',(select coalesce(jsonb_object_agg(g.slug,jsonb_build_object('plays',coalesce(p.n,0),'online',coalesce(l.n,0))),'{}'::jsonb)
      from aimade_internal.arcade_games g left join plays p on p.key=g.slug left join live l on l.page=g.slug),
    'tops',coalesce((select jsonb_object_agg(t.game,jsonb_build_object('name',t.name,'score',t.score)) from
      (select distinct on(game) game,name,score from aimade_internal.arcade_scores where week=aimade_internal.arcade_week() and not hidden order by game,score desc,played_at) t),'{}'::jsonb))$$;
revoke all on function public.arcade_ping(text,uuid) from public,anon,authenticated;
grant execute on function public.arcade_ping(text,uuid) to anon,authenticated;
commit;
