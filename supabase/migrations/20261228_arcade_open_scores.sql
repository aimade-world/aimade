-- Five games used to stop at a fixed score, so everyone who finished tied at the top of the board.
-- They now run until the player fails, and their limits move up to match. Safe to rerun.
-- Colour Memory: up to 100 points a round with three seconds of viewing before each, no last round.
-- Bun Tower, Milk Tea and Dim Sum Shuffle: one point a round, no last round.
-- Fishball Bank Shot: up to 12 extra dumplings at 100 points each, plus up to 100 for the shot.
insert into aimade_internal.arcade_games(slug,base,per_second,hard_max) values
  ('colour',0,34,20000),('tower',2,2,3000),('tea',2,0.85,1000),('baskets',2,0.4,1000),('fishshot',1300,0,1300)
on conflict(slug) do update set base=excluded.base,per_second=excluded.per_second,hard_max=excluded.hard_max;
