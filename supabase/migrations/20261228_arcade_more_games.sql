-- Score limits for the 18 games added on 2026-12-28.
-- A game with no row here gets no visit or play count and cannot start a leaderboard round.
-- A score is accepted up to base + per_second x (seconds since the round started), and never above hard_max.
-- per_second sits just above the fastest pace the game's own rules allow. Safe to run more than once.
insert into aimade_internal.arcade_games(slug,base,per_second,hard_max) values
  ('slipper',3,3.5,3000),('dimsum',5,10,5000),('change',2,3,2000),('oddone',2,3,1000),('squid',5,4,3000),('jianzi',4,5,5000),
  ('waffle',4,8,5000),('dragon',3,3,2000),('typhoon',4,6,5000),('queue',4,7,5000),('headcount',1,0.5,300),('ferry',2,1,1000),
  ('milktea',3,3,3000),('minibus',5,5,5000),('wish',3,2.5,2000),('lion',4,4,3000),('fireworks',4,6,5000),('mahjong',4,4,2000)
on conflict(slug) do update set base=excluded.base,per_second=excluded.per_second,hard_max=excluded.hard_max;
