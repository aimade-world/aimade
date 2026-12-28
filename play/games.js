// AIMade's own games. The home page and every game page read this list; order here is display order.
// Every text is [中文, English]. After editing, run `node tools/build-play.cjs` to refresh the pages and sitemap.
// `tips` are printed on the game page for players and search engines: keep them true to the rules in game.js.
(root=>{root.AIMadeGames=[
  {slug:'tram',color:'#0f7a5c',title:['叮叮疊疊樂','Tram Stacker'],line:['看準就放，把電車一層一層疊上天。','Drop each deck and stack the tram into the sky.'],
    how:['點一下放下車廂。對得越準，車廂越完整；連續對準三次會變闊。','Tap to drop a deck. Land it straight to keep its width; three perfect drops in a row win some back.'],unit:['層','decks'],tag:['手速','Timing'],
    tips:[['疊得越高，車廂來回得越快；先看準節奏再點。','The higher you go, the faster each deck swings. Watch the rhythm before you tap.'],
      ['切走的部分不會回來，只有連續三次完美對準才能把闊度贏回一點。','A sliced-off edge is gone for good. Only three perfect drops in a row win some width back.'],
      ['疊到 14 層天色轉黃昏，28 層入黑，42 層以上滿天星。','The sky turns to sunset at 14 decks, dusk at 28 and a full night sky past 42.']]},
  {
    "slug": "bus", "club": "bus", "title": ["趕巴士！", "Catch That Bus!"], "color": "#bd3826",
    "line": ["架巴士就嚟開！你對手指跑得幾快？", "The bus is pulling away. How fast can your fingers run?"],
    "how": ["撳畫面任何位置，一下跑一步。第一下開始計時，夠鐘前跑足指定步數就上到車。", "Tap anywhere to run, one step per tap. Your first tap starts the clock. Hit the step target before the bus leaves."],
    "tag": ["手速", "Speed"], "unit": ["架", "buses"],
    "tips": [
      ["頭兩架都畀你 10 秒。第一架要跑 20 步，第二架要跑 40 步。", "You get 10 seconds for each of the first two buses. The first takes 20 taps and the second takes 40."],
      ["上車後，撳右邊「繼續」追下一架，或者撳左邊「結算分享」睇成績。", "After boarding, choose the yellow button on the right to keep running or the green button on the left to see your score."],
      ["追唔切下一架，之前趕到嘅巴士照計。", "If you miss a bus, every bus you caught still counts."]
    ]
  },
  {
    "slug": "fishshot", "club": "fish", "title": ["魚蛋加餸戰", "Fishball Bank Shot"], "color": "#b75018",
    "line": ["燒賣擋住正路，試吓借枱邊彈粒魚蛋入碗。", "Siu mai in the way? Bounce your fishball off the side of the table."],
    "how": ["向斜後拉，睇住綠色虛線瞄準，放手射魚蛋入碗。拉得越長，彈得越大力。", "Drag diagonally back to aim, then release to shoot the fishball into the bowl. A longer pull gives it more power."],
    "tag": ["瞄準", "Aim"], "unit": ["分", "points"],
    "tips": [
      ["綠點只會畫出頭一段路線。第一球可以試吓向左下角拉大約 45 度。", "The green dots show only the start of the shot. Try pulling down and left at about 45 degrees on the opening board."],
      ["燒賣都會彈走魚蛋。射唔入，保留原本力度，改少少角度再試。", "The dumplings bounce the ball too. If you miss, keep the pull length steady and change the angle a little."],
      ["一嘢入碗有 100 分，每多試一次少 1 分，最低有 1 分。每粒額外燒賣再加 100 分。", "A first-try shot earns 100 points. Each extra try costs one point down to a minimum of one. Each extra dumpling adds 100 points."]
    ]
  },
  {
    "slug": "cafe", "club": "cafe", "title": ["茶記得我一個", "Café for One"], "color": "#11685c",
    "line": ["一個伙記頂五更，最怕撞瀉杯茶嗰個係自己。", "Five shifts, one waiter. Watch out for your past selves."],
    "how": ["撳「開工喇！」，再撳星星枱送餐，送完返中間攞下一碟。亦可以一路拖住伙記行。", "Tap the red button to start. Tap the starred table to serve, then the centre to pick up another dish. You can also drag to steer."],
    "tag": ["走位", "Routes"], "unit": ["碟", "dishes"],
    "tips": [
      ["每更 10 秒，一共五更。每次開新一更，之前嘅你都會照原路再送一次餐，送到嘅碟數照計。", "There are five 10-second shifts. Each earlier version of you repeats its route and earns points for the dishes it serves."],
      ["頭一更送得快，之後四更都受惠。盡量行短路，留返位畀自己避開分身。", "A quick first shift pays off four more times. Keep your routes short and leave room to dodge."],
      ["捧住餐撞到行緊嘅分身，返中間攞過就可以繼續。", "If a moving double knocks a dish out of your hands, head back to the centre for a replacement."]
    ]
  },
  {
    "slug": "van", "club": "van", "title": ["有落呀！", "Next Stop, Please!"], "color": "#bf342b",
    "line": ["叫早咗要行路，叫遲咗就過站。你幾時嗌停？", "Call too early and you walk. Call too late and you miss your stop."],
    "how": ["撳「撳掣上車」。見到「依家撳實」就撳住紅掣，聲量入綠格嗰刻放手，等司機煞車。", "Take the red button on the left to board. When 依家撳實 appears, hold the red button. Release as the meter enters the green zone."],
    "tag": ["時機", "Timing"], "unit": ["站", "stops"],
    "tips": [
      ["「放手！」即係聲量啱喇。太細聲司機聽唔到，太大聲又會嚇親佢。", "放手！ means release now. Too quiet and the driver misses your call. Too loud and you startle the driver."],
      ["小巴要行多一段先停得定。等到個站喺正面前先叫，就可能太遲。", "The minibus needs room to brake. Waiting until you reach the stop can mean sailing past it."],
      ["每次停啱位計一站，失手一次就完場。", "Each successful stop counts as one. A single missed stop ends the ride."]
    ]
  },
  {
    "slug": "tower", "club": "tower", "title": ["菠蘿包疊疊樂", "Pineapple Bun Tower"], "color": "#ac511e",
    "line": ["啱啱出爐嘅菠蘿包，夠唔夠穩陣疊到 20 個？", "Can you balance 20 fresh pineapple buns on one plate?"],
    "how": ["睇住上面個包左右擺，對準下面個包就撳一下放低。第一個要對準隻碟。", "Watch the bun swing and tap anywhere to drop it. Aim for the plate first, then the centre of the bun on top."],
    "tag": ["平衡", "Balance"], "unit": ["個", "buns"],
    "tips": [
      ["白色虛線幫你睇落點。個包落緊嗰陣仲會向前飄少少。", "Use the dotted line to judge the landing. The bun keeps drifting a little as it falls."],
      ["連續幾個偏埋同一邊會越疊越斜。見到「正中」即係對得準。", "Several off-centre drops on the same side can tip the stack. 正中 means you landed squarely."],
      ["每跌一個扣一粒心，接穩咗嘅包照計。跌三次就收工。", "A fallen bun costs a heart. The buns already standing still count. Three drops off the stack end the game."]
    ]
  },
  {
    "slug": "tea", "club": "tea", "title": ["奶茶七分滿", "Milk Tea Rush"], "color": "#9b4b22",
    "line": ["第一杯斟七分滿，第二杯又要幾多？", "The first glass needs 70%. Check the next order before you pour."],
    "how": ["撳住畫面斟奶茶，放手停。等奶茶同奶泡落晒杯，茶面喺綠色範圍內就計一杯。", "Hold anywhere to pour and release to stop. The glass counts if the tea and foam settle inside the green band."],
    "tag": ["準繩", "Precision"], "unit": ["杯", "glasses"],
    "tips": [
      ["右邊係目標，左邊係而家嘅份量。放手嗰陣仲有奶茶喺半空，記得預早停。", "The right label is the target. The left shows the current level. Stop early to allow for the tea still in mid-air."],
      ["「斟少咗」即係未夠，「斟多咗」即係過咗。越斟越快，綠色範圍亦會收窄。", "斟少咗 means too little and 斟多咗 means too much. The stream speeds up and the green band narrows as you progress."],
      ["斟啱 12 杯就贏，失手三次就收檔。", "Serve 12 good glasses to win. Three misses close the tea stall."]
    ]
  },
  {
    "slug": "baskets", "club": "dimsum", "title": ["點心記憶王", "Dim Sum Shuffle"], "color": "#b12d26",
    "line": ["冚蓋、換位，仲認唔認得邊籠係你叫嘅點心？", "The lids go on and the baskets swap places. Can you follow your order?"],
    "how": ["撳一下開始。對住頂部幅圖，記實發光嗰籠。等蒸籠換完位，夠鐘前撳開目標嗰籠。", "Tap to start. Match the picture at the top to the glowing basket. Follow it through the shuffle, then tap it before time runs out."],
    "tag": ["記性", "Memory"], "unit": ["籠", "baskets"],
    "tips": [
      ["籠蓋個號碼係位置。換位嗰陣，對眼跟住蒸籠行。", "The numbers mark positions. Keep your eyes on the moving basket as it changes places."],
      ["由四籠加到六籠，再加到九籠。越後面換位次數越多，揀嘅時間越短。", "Four baskets grow to six and then nine. Later rounds have more swaps and less time to choose."],
      ["揀錯或者超時都會扣一粒心。用晒三粒心前認啱 12 籠就贏。", "A wrong pick or a timeout costs a heart. Find 12 orders before you lose all three hearts."]
    ]
  },
  {
    "slug": "harbour", "club": "ferry", "title": ["渡輪泊岸", "Harbour Crossing"], "color": "#146b83",
    "line": ["穿過紅色浮標，對準對岸嘅黃色泊位。", "Thread the ferry past the red buoys and into the yellow berth."],
    "how": ["左右拖動手指開船。避開紅色浮標，到對岸嗰刻要將船身對準黃框。", "Drag left or right to steer. Clear the red buoys and line up with the yellow box as you reach the pier."],
    "tag": ["操船", "Steering"], "unit": ["程", "crossings"],
    "tips": [
      ["渡輪轉向有少少延遲。過咗眼前嘅浮標，就望定下一個空位。", "The ferry takes a moment to turn. As you clear one row of buoys, look for the next gap."],
      ["「順利泊岸」代表完成一程。下一程會自動開船，航速更快，泊位亦會收窄。", "順利泊岸 means you docked safely. The next trip starts automatically, with a faster boat and a tighter berth."],
      ["撞浮標或者泊錯位都會即刻完場。", "Hitting a buoy or missing the berth ends the run."]
    ]
  },
  {
    "slug": "rewire", "club": "neon", "title": ["霓虹急修", "Neon Rescue"], "color": "#613698",
    "line": ["街坊等緊開舖，快啲由左至右駁通電線！", "The shop is about to open. Get the neon sign glowing in time."],
    "how": ["撳一下格仔，電線就順時針轉四分一圈。倒數完之前，由左邊閃電駁到右邊箭嘴就過關。", "Tap a tile to rotate its wire 90 degrees clockwise. Connect the lightning bolt on the left to the arrow on the right before time runs out."],
    "tag": ["解謎", "Puzzle"], "unit": ["盞", "signs"],
    "tips": [
      ["由亮起嘅電線尾開始試。只要有一條路駁到出口，其他格仔可以唔理。", "Start at the end of the lit wire. One continuous path to the exit is enough, so leave unused tiles alone."],
      ["第一關試吓先撳正中間，再撳佢上面嗰格。亮燈後下一個招牌會自動出現。", "On the opening puzzle, tap the centre tile and then the one above it. The next sign appears automatically."],
      ["頭三個招牌係 3×3，第四個開始變 4×4，每關時間由 16 秒逐步減到 9 秒。", "The first three signs use a 3×3 grid. From the fourth it becomes 4×4. The timer drops from 16 seconds to a minimum of nine."]
    ]
  },
  {
    "slug": "laundry", "club": "laundry", "title": ["落雨收衫", "Beat the Rain"], "color": "#196e88",
    "line": ["天台落雨喇！快啲收衫，留返隻貓喺度。", "Rain on the roof! Rescue the laundry and leave the cats alone."],
    "how": ["由頂層開始，撳住每件衫向下掃。趕喺嗰層倒數完之前收齊衫褲，咪拉到隻貓。", "Start on the top line. Swipe down on each garment to bring it in before that row’s timer expires. Leave the cat where it is."],
    "tag": ["反應", "Reflex"], "unit": ["件", "items"],
    "tips": [
      ["每層有兩件衫同一隻貓，三層一共六件衫。收齊就會換下一棚。", "Each line holds two items and a cat. Bring in all six items across three lines to get a fresh rack."],
      ["見到黃色箭嘴，跟住方向向下掃。淨係撳一下收唔到衫。", "Follow the yellow arrows with a short downward swipe. A tap alone leaves the washing on the line."],
      ["拉咗隻貓，或者夠鐘仲有衫未收，都會即刻完場。", "Pulling a cat off the line or leaving a row unfinished at the deadline ends the game."]
    ]
  },
  {
    "slug": "tracks", "club": "tram", "title": ["叮叮轉軌", "Tram Switch"], "color": "#14674b",
    "line": ["左軌定右軌？揀啱邊，街坊先上到車。", "Left track or right? Switch sides to pick up waiting passengers."],
    "how": ["撳底部「開車喇！」，再撳畫面左邊或者右邊轉軌。揀有乘客嗰邊，避開路障。", "Tap the bottom button to set off. Tap the left or right side to switch tracks. Choose the track with passengers and avoid the barrier."],
    "tag": ["反應", "Reflex"], "unit": ["人", "passengers"],
    "tips": [
      ["「左軌」同「右軌」話你知下一站啲人企喺邊。已經喺嗰邊就唔使再撳。", "左軌 means left track and 右軌 means right. If you are already on the right track for the next stop, stay there."],
      ["每站有一至三個人，接到幾多個就計幾多個。", "Each stop has one to three people waiting. Your score counts every passenger who boards."],
      ["站同站之間嘅時間越嚟越短，撞三次路障就收車。", "The gaps between stops get shorter. Three collisions end your shift."]
    ]
  },
  {
    "slug": "keeper", "club": "keeper", "title": ["屋邨神龍", "Courtyard Keeper"], "color": "#146047",
    "line": ["屋邨波地鬥射十二碼，呢球你撲邊面？", "Penalty shootout on the estate pitch. Which way will you dive?"],
    "how": ["撳「開波喇！」，睇實黃圈出喺邊。撳左、中、右揀撲救方向，亦可以向左右掃。", "Tap the bottom button to kick off. Watch for the yellow ring. Tap left, centre or right to make the save, or swipe sideways to dive."],
    "tag": ["守門", "Goalkeeping"], "unit": ["球", "saves"],
    "tips": [
      ["三個掣由左至右係「左」、「中」、「右」。每球開始，門將都會企返正中間。", "The buttons read 左 for left, 中 for centre and 右 for right. The keeper starts each penalty in the middle."],
      ["第一球向左射。之後出腳越嚟越快，見到黃圈就要郁。", "The first penalty goes left. Later kicks come faster, so react as soon as the ring appears."],
      ["救到一球計一球，失三球就完場。", "Every save counts. Concede three goals and the shootout ends."]
    ]
  },
  {
    "slug": "pairs", "club": "mahjong", "title": ["對對碰", "Mahjong Sprint"], "color": "#196651",
    "line": ["45 秒麻雀快局，睇吓你清到幾多枱。", "A 45-second mahjong sprint. How many tables can you clear?"],
    "how": ["撳「開牌喇！」，記住牌面同位置。冚牌後撳兩隻相同嘅牌，配到一對就收走一對。", "Tap the bottom button to deal. Memorise the tiles while they are face up, then tap two matching tiles to remove the pair."],
    "tag": ["記性", "Memory"], "unit": ["對", "pairs"],
    "tips": [
      ["見到「記住牌面！」就趁機記低幾對。第一枱有六對，每清一枱加兩對，最多十二對。", "記住牌面！ is your cue to memorise the layout. Start with six pairs. Each new table adds two more, up to twelve."],
      ["反錯兩隻會冚返埋。記實佢哋個位，下一手可能用得着。", "Mismatched tiles turn back over. Remember both positions for your next pick."],
      ["45 秒係幾枱共用。早啲清枱，就有多啲時間配下一枱。", "All tables share the same 45-second clock. Clear the first one quickly to leave time for the next deal."]
    ]
  },
  {
    "slug": "market", "club": "market", "title": ["街市找續王", "Market Till Sprint"], "color": "#a83427",
    "line": ["街市開檔，畀你 40 秒，找得啱幾多單？", "The market is open. How many customers can you serve in 40 seconds?"],
    "how": ["撳「開檔喇！」。用右邊客人畀嘅錢減左邊貨價，再撳銀仔湊夠要找嘅數。啱數就自動轉下一單。", "Tap the bottom button to open. Subtract the price on the left from the payment on the right. Tap coins to give exact change and move to the next sale."],
    "tag": ["心算", "Mental maths"], "unit": ["單", "sales"],
    "tips": [
      ["第一單要找 $7，撳一個 $5 再撳一個 $2 就得。", "The first customer needs $7 back. Tap a $5 coin and a $2 coin."],
      ["「已找」係你撳咗幾多錢。$1、$2、$5 同 $10 銀仔都可以重複用。", "已找 shows how much you have handed over. You can use any of the $1, $2, $5 and $10 coins more than once."],
      ["找多咗會扣兩秒，同一單由零開始再找。", "Give too much and you lose two seconds. The same customer stays while you count the change again from zero."]
    ]
  },
  {slug:'slipper',color:'#6b4fa0',title:['打小人','Slipper Smash'],line:['拖鞋在手，見小人就打。','Slipper in hand. Smack every paper villain.'],
    how:['點一下冒出來的小人，用拖鞋打走它。金色的貴人不要打；小人跑掉或打中貴人，都會少一顆心。','Tap the paper villains as they pop up. Leave the golden ones alone. A villain that gets away, or a golden one you hit, costs a heart.'],unit:['分','points'],tag:['反應','Reflex'],
    tips:[['白色小人打一下就走；深色的要打兩下，值 2 分，15 分後才出現。','Pale villains go in one hit. Dark ones take two hits and are worth 2; they appear from 15 points.'],
      ['金色貴人自己會走，不理它不會扣心。','Golden figures leave by themselves. Ignoring them costs nothing.'],
      ['打空不扣心，所以寧可快手。分數越高，小人停留得越短。','A swing at nothing costs nothing, so be quick. The higher your score, the less time each villain stays.']]},
  {slug:'fishball',color:'#c8321f',title:['魚蛋串串','Fishball Skewer'],line:['客人等著吃，按次序串好一串。','Hungry customers. Skewer the right snack in the right order.'],
    how:['看上方訂單。輪到的小吃來到竹籤前面，就點一下串起來。串錯或超時會少一顆心。','Check the order. Tap when the next snack lines up with the skewer. A wrong snack or a slow order costs a heart.'],unit:['串','skewers'],tag:['手速','Timing'],
    tips:[['落空不扣心，串錯才扣。沒把握就等下一顆。','A miss costs nothing; only the wrong snack costs a heart. If unsure, wait for the next one.'],
      ['頭三串每串三顆，之後變四顆，第十串起每串五顆。','The first three orders have three snacks, then four, and five from the tenth order on.'],
      ['時間條變紅代表只剩不到三秒；超時會少一顆心，並換一張新訂單。','A red timer means under three seconds. Running out costs a heart and brings a new order.']]},
  {slug:'squid',color:'#0b5fa5',title:['夜釣墨魚','Night Squid'],line:['燈一開，墨魚就來。放線、收線，滿載而歸。','Lamp on, squid rising. Drop the line and haul them in.'],
    how:['按住放線，放手收線。魚鉤碰到墨魚就會釣住，拉回船上才算分。碰到水母會掉光，並扣 6 秒。','Hold to lower the line, let go to reel in. The hook catches any squid it touches, and they count once they reach the boat. A jellyfish makes you lose the catch and 6 seconds.'],unit:['分','points'],tag:['釣魚','Fishing'],
    tips:[['一次最多釣三隻：一隻 1 分，兩隻共 3 分，三隻共 6 分。','The hook holds up to three: one is worth 1 point, two are worth 3 and three are worth 6.'],
      ['深水的大墨魚，每隻再加 1 分。','Each big squid from the deep adds one more point.'],
      ['每 8 分多一隻水母，最多五隻。收穫越多，加回的時間越多。','Every 8 points brings another jellyfish, up to five. The bigger the haul, the more time you win back.']]},
  {slug:'drip',color:'#2c6fbb',title:['避開冷氣水','Mind the Drip'],line:['夏天走在街上，頭頂那一滴最難防。','Summer streets, leaky air conditioners. Stay dry.'],
    how:['左右拖動（或按左右鍵）閃避水滴。拿到凍檸茶加 5 分，雨傘可以擋一次。','Drag, or use the arrow keys, to dodge. Iced lemon tea is worth 5 points; an umbrella blocks one hit.'],unit:['分','points'],tag:['閃避','Dodge'],
    tips:[['冷氣機一震就是快滴水，看上面比看水滴更快。','A unit shakes just before it drips. Watching the units is faster than watching the drops.'],
      ['差不多一半水滴會瞄準你頭頂那一部，站著不動最危險。','Nearly half the drops aim at the unit above your head, so standing still is the riskiest move.'],
      ['每滴落地的水 1 分；玩到 22 秒後，有時會兩滴一起來。','Every drop that hits the ground is a point. After 22 seconds, two can fall at once.']]},
  {slug:'fireworks',color:'#3b2a8c',title:['維港煙花','Harbour Fireworks'],line:['煙花升到最高點，點一下讓它開花。','Tap each rocket at its peak and light up the harbour.'],
    how:['煙花升空時點它，讓它爆開。升到光圈那個最高點才點有 2 分，早一點點 1 分。三枚沒有開花就結束。','Tap a rocket as it climbs to set it off. At the top, inside its ring, scores 2; earlier scores 1. Three duds end the round.'],unit:['分','points'],tag:['時機','Timing'],
    tips:[['光圈會一直縮小，圈線變粗就是到了最高點。','The ring keeps shrinking. When its line turns thick, the rocket is at its peak.'],
      ['煙花在最高點只停留一瞬間，之後就會熄滅下墜。','A rocket hangs at the top only for a moment, then fizzles and falls.'],
      ['分數越高，煙花升得越快，也放得越密。','As your score climbs, rockets rise faster and launch closer together.']]},
  {slug:'neon',color:'#7a1fa2',title:['霓虹接線','Neon Rewire'],line:['轉一轉電線，讓整塊招牌重新亮起來。','Turn the wires until the whole sign lights up again.'],
    how:['點一下格子，電線會轉九十度。全部接通就過關，並會加時間。','Tap a tile to turn it. Connect every wire to clear the sign and earn more time.'],unit:['塊招牌','signs'],tag:['益智','Puzzle'],
    tips:[['電由中間的 ⚡ 出發，先接好中間，再向外推。','Power starts at the ⚡ in the middle. Fix the centre first and work outwards.'],
      ['開局有 40 秒。每亮一塊招牌會加時間，招牌越大加得越多。','You start with 40 seconds. Each finished sign adds time, and bigger signs add more.'],
      ['招牌由 3×3 開始，最大去到 7×7。用鍵盤可以按方向鍵選格、空白鍵轉動。','Signs grow from 3×3 up to 7×7. On a keyboard, use the arrow keys to move and Space to turn.']]},
  {slug:'dragon',color:'#c62828',title:['舞龍追珠','Dragon Chases the Pearl'],line:['龍追著珠走，越吃越長，別撞到自己。','The dragon follows the pearl and grows. Do not run into yourself.'],
    how:['手指或滑鼠指到哪裡，龍頭就轉向哪裡；用電腦也可以按左右鍵轉彎。吃龍珠加分，撞到自己的身體或爆竹就結束。','The dragon turns toward your finger or mouse; on a keyboard, the left and right keys steer. Eat pearls to score. Hitting your own body or a firecracker ends the round.'],unit:['分','points'],tag:['操控','Steering'],
    tips:[['碰到牆只會反彈，不會輸。','Walls only bounce you back. They never end the round.'],
      ['紅色利是值 3 分，但 5 秒後就消失。','A red packet is worth 3 points, but it is gone after 5 seconds.'],
      ['5 分後開始有爆竹，每吃一顆珠就換位置；半透明閃動時還不會爆。','Firecrackers appear from 5 points and move every time you eat a pearl. While they are faint and flickering they are still harmless.']]},
  {slug:'colour',color:'#d9480f',title:['三秒記色','Colour Memory'],line:['看三秒，然後憑記憶把顏色調出來。','Look for three seconds, then mix it from memory.'],
    how:['記住出現的顏色，再用色板和色條調出來。一共五題，每題最高 100 分。','Remember the colour, then mix it with the pad and the hue bar. Five rounds, up to 100 points each.'],unit:['分（滿分 500）','out of 500'],tag:['眼力','Eye'],
    tips:[['先用色條定好是哪一種顏色，再在色板調深淺和鮮豔度。','Pick the hue on the bar first, then set brightness and saturation on the pad.'],
      ['分數按眼睛看到的差別計算，不是按數字差多少。','Scores follow how different the colours look to the eye, not how far apart the numbers are.'],
      ['單題 95 分以上才算「神眼」。','Only 95 or more in a round earns “Eagle eye”.']]},
  {slug:'typhoon',color:'#2f5f8f',title:['十號風球','Typhoon No. 10'],line:['風雨從四面八方來，一把傘擋得住嗎？','Wind and rain from every side. One umbrella.'],
    how:['拖動手指或移動滑鼠（或按左右鍵）轉動雨傘，擋住吹來的雨水和雜物。每擋一件 1 分，被打中三次就結束。','Drag, move the mouse or use the arrow keys to turn the umbrella and block whatever blows in. Each block is a point. Three hits and the round is over.'],unit:['分','points'],tag:['防守','Defence'],
    tips:[['不論從哪一邊來，東西飛到你身邊所需的時間都一樣。','Whichever side it comes from, everything takes the same time to reach you.'],
      ['10 分後，有時一件剛到，對面又來一件，要快轉半圈。','From 10 points, one is sometimes followed by another from the opposite side. Be ready to swing half a turn.'],
      ['分數越高，雨傘會慢慢變窄，東西也來得更快。','As your score climbs the umbrella slowly narrows and things arrive faster.']]},
  {slug:'doors',color:'#b3261e',title:['車門即將關上','Doors Closing'],line:['嘟嘟嘟——這班車，趕得上嗎？','Beep beep beep. Can you make this train?'],
    how:['車門開夠闊時點一下衝進去。越極限越高分，撞到門就完了。','Tap to dash in while the doors are wide enough. Tighter gaps score more. Hit the door and it is over.'],unit:['分','points'],tag:['膽量','Nerve'],
    tips:[['跑到車門要一點時間，要比你想的早一點出發。','The dash takes a moment, so go slightly earlier than feels right.'],
      ['門縫越窄分數越高：寬鬆 1 分，緊一點 2 分，剛好擠得過 3 分。','Tighter gaps pay more: 1 point for an easy one, 2 for a close one, 3 for a squeeze.'],
      ['車門開關五次還不上車，列車就開走。第七班車起，車門會忽快忽慢。','Wait through five door cycles and the train leaves. From the seventh train on, the doors change pace.']]},
  {slug:'lion',color:'#b71c1c',title:['舞獅採青','Lion on the Poles'],line:['梅花樁上一步一步跳，跳得準才採到青。','Leap from pole to pole. Land true to pluck the greens.'],
    how:['按住蓄力，放手就跳：按得越久，跳得越遠。跳上前面的樁得分，踏空就結束。','Hold to charge and let go to jump: the longer you hold, the farther you leap. Land on a pole ahead to score. Miss and the round is over.'],unit:['分','points'],tag:['跳躍','Jump'],
    tips:[['落在樁頂白色的中間位是「正中」，有 2 分；其餘位置 1 分。','Landing on the white middle of a pole is a centre landing worth 2. Anywhere else is 1.'],
      ['樁上面吊著生菜時，正中落地就是「採青」，有 4 分。','When a lettuce hangs above a pole, a centre landing plucks it for 4 points.'],
      ['可以一次跳過一根樁。越後面，樁越窄，距離越遠。','You may leap over a pole. Further on, poles get narrower and farther apart.']]},
  {slug:'dimsum',color:'#b5521d',title:['點心分籠','Dim Sum Sorter'],line:['白色放左，黃色放右，手要快。','White ones left, yellow ones right. Be quick.'],
    how:['點畫面左邊或右邊（或按左右鍵），把最下面那件點心放進對的蒸籠。放對加時間，放錯扣 2.5 秒，時間用完就結束。','Tap the left or right side, or press the arrow keys, to send the bottom piece to the right basket. A right one adds time, a mistake costs 2.5 seconds, and the round ends when time runs out.'],unit:['件','pieces'],tag:['分類','Sorting'],
    tips:[['每個蒸籠下面的牌子畫著它收哪幾款，拿不準就看牌子。','The card under each basket shows what belongs there. Check it when unsure.'],
      ['放滿 12 件之後，兩個蒸籠會不時換邊；牌子變黃就是剛換了。','After 12 pieces the baskets swap sides now and then. The cards flash yellow when they do.'],
      ['25 件之後多了叉燒包和蛋撻：叉燒包跟蝦餃一邊，蛋撻跟燒賣一邊。','From 25 pieces, buns and egg tarts join in: buns go with the shrimp dumplings, tarts with the siu mai.']]},
  {slug:'waffle',color:'#b26a00',title:['雞蛋仔出爐','Egg Waffle Rush'],line:['幾個爐一起開，哪一底先熟？','Several irons going at once. Which one is done first?'],
    how:['圓圈變綠就點那個爐，把雞蛋仔取出來。太早取沒有分，燒焦會少一顆心。','Tap an iron when its ring turns green to take the waffle out. Too early scores nothing. A burnt one costs a heart.'],unit:['分','points'],tag:['多工','Multitask'],
    tips:[['綠圈快走完才取是「金黃」，有 2 分；早一點取 1 分。','Wait until the green ring is almost done for a golden waffle worth 2. Earlier is worth 1.'],
      ['圓圈變紅還來得及：這時取出不扣心，只是沒有分。','A red ring can still be saved: taking it out then costs no heart, it just scores nothing.'],
      ['開頭有四個爐，10 分後六個爐全開，而且越烤越快。','You start with four irons. All six open at 10 points, and they cook faster as you go.']]},
  {slug:'minibus',color:'#b3261e',title:['小巴飛站','Minibus Dash'],line:['紅色小巴在路上，左閃右避不停站。','A red minibus weaving through traffic.'],
    how:['點畫面左邊或右邊（或按左右鍵）換線，避開前面的車。每超過一部車 1 分，接到等車的乘客 3 分。撞車就結束。','Tap the left or right side, or press the arrow keys, to change lanes and avoid the traffic. Each vehicle you pass is a point and each waiting passenger is 3. A crash ends the round.'],unit:['分','points'],tag:['飛車','Driving'],
    tips:[['每一排車至少留一條線是空的。','Every row of traffic leaves at least one lane free.'],
      ['乘客只會站在空的那條線上，駛到他面前就接到。','Passengers only wait in the free lane. Pull up to one to pick them up.'],
      ['分數越高，路走得越快，每排車也貼得越近。','The higher your score, the faster the road moves and the closer the rows come.']]},
  {slug:'jianzi',color:'#2e7d32',title:['踢毽子','Keep It Up'],line:['毽子不落地，就一直有分。','Keep the shuttlecock off the ground.'],
    how:['毽子落到虛線以下，就點它把它踢起。點它的左邊，它會飛向右邊。落地就結束。','When the shuttlecock drops below the dashed line, tap it to kick it up. Tap its left side and it flies right. If it lands, the round is over.'],unit:['分','points'],tag:['手感','Touch'],
    tips:[['等它快落地才踢是「險救」，有 2 分；平常踢一下 1 分。','A kick just above the ground is a late save worth 2. A normal kick is worth 1.'],
      ['毽子還在快速上升時踢不到，要等它慢下來。','You cannot kick it while it is still rising fast. Wait for it to slow.'],
      ['到 20 分會多一個毽子，兩個都不能落地。','At 20 points a second shuttlecock joins, and neither may land.']]},
  {slug:'wish',color:'#c2571a',title:['許願樹','Wishing Tree'],line:['把寶牒拋上許願樹，掛得住才算數。','Throw your wish up into the tree and make it stick.'],
    how:['按住畫面向後拉，像彈弓一樣，放手就把寶牒拋出去。拋中樹上的光圈得分，落空三次就結束。','Press and pull back like a slingshot, then let go to throw. Hit the glowing ring in the tree to score. Three misses end the round.'],unit:['分','points'],tag:['瞄準','Aim'],
    tips:[['拉得越遠，拋得越大力；白點只顯示飛行路線開頭的一小段。','A longer pull is a harder throw. The white dots show only the first part of the flight.'],
      ['拋中光圈中心是「正中」，有 2 分。','Hitting the middle of the ring is a bullseye, worth 2.'],
      ['3 分後開始有風，畫面上方箭嘴越多，風越大。光圈也會越來越小。','Wind starts at 3 points; more arrows at the top mean stronger wind. The ring also gets smaller.']]},
  {slug:'milktea',color:'#a0522d',title:['絲襪奶茶','Pull the Tea'],line:['一杯港式奶茶，倒到線就夠。','One Hong Kong milk tea. Stop right at the line.'],
    how:['按住倒茶，茶到綠線就放手。越接近線分數越高；差太遠或滿瀉，會少一顆心。','Hold to pour and let go when the tea reaches the green line. Closer scores more. Too far off, or a spill, costs a heart.'],unit:['分','points'],tag:['準繩','Precision'],
    tips:[['相差不到杯高的 2% 是「完美」3 分，5% 以內 2 分，10% 以內 1 分。','Within 2% of the glass is Perfect, worth 3. Within 5% is 2 points and within 10% is 1.'],
      ['按得越久茶倒得越急，不要等到最後一刻才放手。','The longer you hold, the faster it pours, so do not leave it to the last instant.'],
      ['每杯只能倒一次。12 分後，綠線會上下浮動。','Each glass gets one pour. From 12 points the green line drifts up and down.']]},
  {slug:'mahjong',color:'#14704c',title:['麻雀配對','Mahjong Pairs'],line:['先看一眼，再憑記性翻出一對對。','One quick look, then find the pairs from memory.'],
    how:['開始時所有牌會亮一下。之後每次翻兩隻，一樣就留下，不一樣會蓋回去。時間用完就結束。','Every tile shows for a moment at the start. Then turn over two at a time: a match stays, a mismatch turns back. The round ends when time runs out.'],unit:['分','points'],tag:['記性','Memory'],
    tips:[['連續配對成功，第二對起每對 2 分；翻錯一次就重新計。','Matches in a row score 2 each from the second one. One mismatch resets the run.'],
      ['清完一版加 15 秒，時間最多存 60 秒。','Clearing a board adds 15 seconds, up to 60 in the bank.'],
      ['第一版 12 隻牌，之後兩版 16 隻，再之後每版 20 隻。看牌的時候不計時。','The first board has 12 tiles, the next two have 16 and the rest have 20. The clock waits while you look.']]},
  {slug:'change',color:'#1f8a4c',title:['街市找續','Market Change'],line:['客人給錢，你找續，一塊錢都不能錯。','They pay, you give change. Not a dollar off.'],
    how:['看客人買了多少、給了多少，點錢幣和鈔票湊出要找的數目。找多了或太慢，都會少一顆心。','See what the customer owes and what they handed over, then tap coins and notes to make the change. Too much, or too slow, costs a heart.'],unit:['分','points'],tag:['心算','Maths'],
    tips:[['剛好湊夠就會自動交出，不用按確認。用電腦可以按 1 至 6 鍵。','The change is handed over the moment it adds up, with nothing to confirm. On a keyboard, keys 1 to 6 work too.'],
      ['用最少的錢幣和鈔票湊出來有 2 分，否則 1 分。先用大面額。','Using the fewest coins and notes scores 2, otherwise 1. Start with the biggest ones.'],
      ['開頭客人只付 $10 或 $20；4 分後有人付 $50，12 分後有人付 $100。','At first customers pay with $10 or $20. From 4 points some pay with $50, and from 12 points some pay with $100.']]},
  {slug:'oddone',color:'#b0206a',title:['火眼金睛','Odd One Out'],line:['滿版一樣的字，只有一個不同。','A board of the same Chinese character, except one. No reading needed.'],
    how:['找出唯一不同的那個字，點它。找對加時間，點錯扣 3 秒，時間用完就結束。','Find the one character that differs and tap it. A right answer adds time, a wrong one takes 3 seconds away, and the round ends when time runs out.'],unit:['題','found'],tag:['找不同','Spot it'],
    tips:[['開局有 30 秒，最多也只能存 30 秒。','You start with 30 seconds and can never bank more than 30.'],
      ['格子由 3×3 開始，找對 3 題變 4×4，之後一路加到 7×7。','The board starts at 3×3, grows to 4×4 after three finds, and keeps growing up to 7×7.'],
      ['越後面每題加的時間越少，由 2 秒多減到 1 秒。','Each find adds less time as you go, from just over 2 seconds down to 1.']]},
  {slug:'queue',color:'#00796b',title:['派籌叫號','Now Serving'],line:['一堆號碼籌，由小到大逐個叫。','A pile of queue tickets. Call them from smallest to largest.'],
    how:['每次點餘下號碼中最小的那張。點對加時間，點錯扣 2 秒，時間用完就結束。','Always tap the smallest number left. A right tap adds time, a wrong one costs 2 seconds, and the round ends when time runs out.'],unit:['分','points'],tag:['專注','Focus'],
    tips:[['每張籌 1 分；整版叫完再加分：九張加 3 分，十六張加 4 分，二十五張加 5 分。','Each ticket is a point. Clearing a board adds more: 3 for nine tickets, 4 for sixteen, 5 for twenty-five.'],
      ['頭兩版是 3×3，之後三版是 4×4，再之後都是 5×5。','The first two boards are 3×3, the next three are 4×4, and after that they are all 5×5.'],
      ['號碼由 1 到 99，不會重複。先掃一眼，找出個位數和十幾號。','Numbers run from 1 to 99 with no repeats. Scan first for the single digits and the teens.']]},
  {slug:'headcount',color:'#3f6fa8',title:['車上幾多人','How Many on Board'],line:['上上落落，最後車上還有多少人？','People get on, people get off. How many are left?'],
    how:['先記住開車時車上的人數，再數著上車和下車的人，最後選出車上有多少人。答錯會少一顆心。','Note how many are on board at the start, keep count as people get on and off, then pick how many are on the tram. A wrong answer costs a heart.'],unit:['班','trams'],tag:['數數','Counting'],
    tips:[['左邊車門只上車，右邊車門只下車。','The left door is only for getting on, the right door only for getting off.'],
      ['第五班車起，會有路人從車前走過。他們沒有上車，不要數。','From the fifth tram, passers-by walk across in front. They never board, so do not count them.'],
      ['每答對一班，下一班上落的人就多一個，走得也更快。','Each correct tram adds one more person to the next and makes everyone walk faster.']]},
  {slug:'ferry',color:'#3d3a8c',title:['小輪泊岸','Dock the Ferry'],line:['開船容易，停得準才是功夫。','Setting off is easy. Stopping on the mark is the skill.'],
    how:['按住開動引擎，放手讓船慢慢滑行。把船身的黃色箭嘴停在碼頭的黃色範圍內，停定就算泊好。衝過頭扣 5 秒，時間用完就結束。','Hold to run the engine and let go to coast. Stop the yellow arrow on the ferry inside the pier’s yellow zone and hold still to dock. Overshooting costs 5 seconds, and the round ends when time runs out.'],unit:['分','points'],tag:['控制','Control'],
    tips:[['船不會立刻停。全速時放手還會滑行一大段，要提早放手。','The ferry does not stop at once. At full speed it glides a long way after you let go, so release early.'],
      ['停在中間的綠色部分是「正中」，有 2 分；其餘黃色範圍 1 分。','Stopping on the green middle is dead centre, worth 2. The rest of the yellow zone is worth 1.'],
      ['4 分後會有逆流把船往回推，要輕輕點引擎才停得住。越後面，碼頭越窄。','From 4 points a head current pushes the ferry back, so feather the engine to hold your place. Piers also get narrower.']]}
];if(typeof module!=='undefined')module.exports=root.AIMadeGames})(typeof window!=='undefined'?window:globalThis);
