-- Street arcade games. Reuse AIMade's existing weekly rankings and rate limits.
-- Bus is scored by buses caught. Custom time trials and daily games stay local.
-- Fish Shot can have up to five extra obstacles, worth 100 points each.
insert into aimade_internal.arcade_games(slug,base,per_second,hard_max) values
 ('bus',       1, 0.8,  2000),
 ('fishshot',600, 0,     600),
 ('cafe',      5, 8,     400),
 ('van',       2, 0.5,  1000),
 ('tower',     2, 2,      20),
 ('tea',       2, 0.85,   12),
 ('baskets',   2, 0.4,    12),
 ('harbour',   1, 0.3,  1000),
 ('rewire',    2, 1.5,  2000),
 ('laundry',   6, 5,    5000),
 ('tracks',    3, 5,   10000),
 ('keeper',    2, 1,    2000),
 ('pairs',     3, 3.5,   160),
 ('market',    3, 5,     180)
on conflict (slug) do nothing;
