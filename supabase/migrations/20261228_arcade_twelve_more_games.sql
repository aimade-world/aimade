-- Score limits for the 12 games added later on 2026-12-28 (order to mop).
-- A game with no row here gets no visit or play count and cannot start a leaderboard round.
-- A score is accepted up to base + per_second x (seconds since the round started), and never above hard_max.
-- per_second sits just above the fastest pace the game's own rules allow. Safe to run more than once.
insert into aimade_internal.arcade_games(slug,base,per_second,hard_max) values
  ('order',2,1,300),('claw',3,2.5,2000),('buns',3,3.5,3000),('cross',8,5,3000),('plane',3,3,2000),('tray',1,0.4,500),
  ('boat',4,7.5,5000),('light',2,1.5,1000),('lift',2,1.2,1000),('kite',2,2.2,3000),('puddle',2,1.6,2000),('mop',2,0.6,500)
on conflict(slug) do update set base=excluded.base,per_second=excluded.per_second,hard_max=excluded.hard_max;
