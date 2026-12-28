-- Only register new titles. All player scores and round counts use the current arcade RPCs.
insert into aimade_internal.arcade_games(slug,base,per_second,hard_max) values
  ('roast',8,16,50000),('bao',36,100,50000),('mail',8,18,50000),
  ('estate',2,2,5000),('taxi',2,2,5000),('sampan',12,15,50000),
  ('sparrow',2,7,50000),('curl',7,7,50000),
  ('shutter',6,7,50000),('sign',60,95,50000)
on conflict(slug) do nothing;
