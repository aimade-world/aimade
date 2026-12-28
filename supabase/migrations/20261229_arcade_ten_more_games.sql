-- Score limits for the 10 games added on 2026-12-29 (cans to goldfish).
-- A game with no row here gets no visit or play count and cannot start a leaderboard round.
-- A score is accepted up to base + per_second x (seconds since the round started), and never above hard_max.
-- None of these games stops at a fixed score. per_second sits just above the fastest pace each game's own rules
-- allow (a cooldown, a scroll speed, how quickly things appear); base covers what is on screen at the start.
-- Safe to run more than once.
insert into aimade_internal.arcade_games(slug,base,per_second,hard_max) values
  ('cans',6,3,3000),('junction',4,4.5,5000),('pinwheel',5,5,5000),('alley',8,3,3000),('scaffold',3,12.5,5000),
  ('boba',40,7,8000),('rps',3,3.7,5000),('mirror',8,9,5000),('hopscotch',8,9,5000),('goldfish',45,5.5,5000)
on conflict(slug) do update set base=excluded.base,per_second=excluded.per_second,hard_max=excluded.hard_max;
