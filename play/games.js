// Games that run on AIMade itself. The home page and every game page read this list; order here is display order.
// `by` is the maker shown on the card and the game page, the same way a creator's name shows on a shared work.
// A game without `by` takes the default at the bottom of this file.
// Every text is [中文, English]. After editing, run `node tools/build-play.cjs` to refresh the pages and sitemap.
// `tips` are printed on the game page for players and search engines: keep them true to the rules in game.js.
(root=>{root.AIMadeGames=[
  {slug:'tram',color:'#0f7a5c',title:['叮叮疊疊樂','Tram Stacker'],line:['看準就放，把電車一層一層疊上天。','Drop each deck and stack the tram into the sky.'],
    how:['點一下放下車廂。對得越準，車廂越完整；連續對準三次會變闊。','Tap to drop a deck. Land it straight to keep its width; three perfect drops in a row win some back.'],unit:['層','decks'],tag:['手速','Timing'],
    tips:[['疊得越高，車廂來回得越快；先看準節奏再點。','The higher you go, the faster each deck swings. Watch the rhythm before you tap.'],
      ['切走的部分不會回來，只有連續三次完美對準才能把闊度贏回一點。','A sliced-off edge is gone for good. Only three perfect drops in a row win some width back.'],
      ['疊到 14 層天色轉黃昏，28 層入黑，42 層以上滿天星。','The sky turns to sunset at 14 decks, dusk at 28 and a full night sky past 42.']]},
  {
    "slug": "shutter",
    "aiRounds": 11,
    "by": "萬利遊戲",
    "color": "#186280",
    "title": [
      "維港打卡王",
      "Harbour Snap"
    ],
    "line": [
      "跟實紅帆船，影張維港明信片。",
      "Track a red junk across Victoria Harbour."
    ],
    "how": [
      "撳實紅帆船跟住佢行，對焦圈滿咗就會自動影相。影得正，分數更高。",
      "Press and follow the red sailboat. Fill the focus ring to take a photo. Keep it centred for more points."
    ],
    "unit": [
      "分",
      "pts"
    ],
    "tag": [
      "追焦",
      "Tracking"
    ],
    "tips": [
      [
        "手指貼住帆船約 0.4 秒，影到得 1 分。",
        "Stay on the junk for about 0.4 seconds to earn a point."
      ],
      [
        "影正中間得 3 分，仲會加 0.6 秒。",
        "A centred photo earns 3 points and 0.6 extra seconds."
      ],
      [
        "連續影正三次，由第三張起每張 5 分。",
        "Get three centred shots in a row for 5 points per shot from then on."
      ]
    ]
  },
  {
    "slug": "roast",
    "aiRounds": 13,
    "by": "萬利遊戲",
    "color": "#b93421",
    "title": [
      "燒味斬料",
      "Roast Pork Chop Shop"
    ],
    "line": [
      "脆皮燒肉送到，睇準一刀斬到件件一樣厚。",
      "Slice the crackling into even pieces as the roast slides past."
    ],
    "how": [
      "燒肉向左移。等肉頭嘅三角標記入綠格，撳一下斬落去。愈近中心愈高分。",
      "The roast moves left. Tap when the triangle on its tip enters the green strip. Aim for the middle."
    ],
    "unit": [
      "分",
      "points"
    ],
    "tag": [
      "節奏",
      "Timing"
    ],
    "tips": [
      [
        "斬中綠格得 1 分，正中間得 3 分。撳早咗會太薄，遲咗就太厚。",
        "A cut in the green zone earns 1 point. Hit the centre for 3. Cut early for a thin slice or late for a thick one."
      ],
      [
        "開局有 18 秒。每連中 4 刀加 1 秒。斬歪或者漏斬，連斬次數就要由頭計。",
        "Start with 18 seconds. Every four good cuts in a row add 1 second. A bad cut or a missed slice breaks the streak."
      ],
      [
        "斬得愈多，燒肉移得愈快。電腦可以撳空白鍵斬。",
        "The roast speeds up with every good cut. On a keyboard, press Space to chop."
      ]
    ]
  },
  {
    "slug": "taxi",
    "aiRounds": 10,
    "by": "萬利遊戲",
    "color": "#bd3426",
    "title": [
      "的士入錶",
      "Taxi Escape"
    ],
    "line": [
      "架紅的畀人泊死咗！郁開幾架車，畀司機出閘開工。",
      "A red taxi is boxed in. Move the other vehicles and get the driver back on the road."
    ],
    "how": [
      "沿住車身方向拖郁啲車，清出一條路，再將紅的拖到右邊出口。22 秒內每放走一架的士計一分。",
      "Slide vehicles along their length to clear a path. Drag the red taxi to the exit on the right. Each taxi out scores a point in 22 seconds."
    ],
    "tag": [
      "解謎",
      "Puzzle"
    ],
    "unit": [
      "架",
      "taxis"
    ],
    "tips": [
      [
        "第一關先將藍車向上推一格，再將紅的向右拖到底。",
        "On the first board, slide the blue car up one space. Then drag the red taxi all the way to the right."
      ],
      [
        "橫車只可以左右移，直車只可以上下移。車同車之間要有空位先郁到。",
        "Horizontal vehicles move left or right. Vertical vehicles move up or down. You need an empty space to slide into."
      ],
      [
        "撳「還原」可以重新排好而家嗰關，之前嘅分數照計，時間亦會繼續倒數。",
        "Reset restores the current car park. You keep your points and the clock keeps ticking."
      ]
    ]
  },
  {
    "slug": "curl",
    "aiRounds": 12,
    "by": "萬利遊戲",
    "color": "#b5362f",
    "title": [
      "冰室滑杯",
      "Lemon Tea Curling"
    ],
    "line": [
      "隔住成張冰室枱，將凍檸茶滑入靶心。",
      "Slide a glass of iced lemon tea across the café counter and land on the bullseye."
    ],
    "how": [
      "向上掃出凍檸茶，掃得愈長滑得愈遠。杯中心停喺紅圈有 1 分、綠圈 3 分、黃心 5 分。限時內盡量多入幾杯！",
      "Swipe upwards to slide your tea. Longer swipes send it farther. Where the glass centre stops earns 1 on red, 3 on green or 5 on yellow. Score as much as you can before time runs out."
    ],
    "unit": [
      "分",
      "points"
    ],
    "tag": [
      "力度",
      "Finesse"
    ],
    "tips": [
      [
        "第一杯試吓垂直向上掃三格瓷磚。每杯之後個靶都會移位。",
        "For the first shot, swipe straight up three tiles. The target moves after each shot."
      ],
      [
        "借枱邊反彈再入圈，額外加 2 分。每杯只計一次反彈獎勵。",
        "Bounce off a rail and finish inside the target for two extra points. This bonus counts once per shot."
      ],
      [
        "停喺黃心加 1.8 秒。夠鐘嗰刻滑緊嘅一杯照計。",
        "A bullseye adds 1.8 seconds. A glass already sliding when time expires can still score."
      ],
      [
        "電腦用左右鍵瞄準，上下鍵調力度，空白鍵出手。",
        "On a keyboard, aim with left and right, adjust power with up and down and press Space to slide."
      ]
    ]
  },
  {
    "slug": "sign",
    "aiRounds": 10,
    "by": "萬利遊戲",
    "color": "#44214f",
    "title": [
      "旺角招牌王",
      "Neon Merge"
    ],
    "line": [
      "由茶檔升到酒樓，一撳連消幾多塊招牌？",
      "Build a neon street, one matching sign at a time."
    ],
    "how": [
      "撳一行放低招牌。同款招牌碰到就合併升級，連鎖合併有額外分。",
      "Tap a column to drop a sign. Matching neighbours merge into a higher level. Chain the merges for bonus points."
    ],
    "unit": [
      "分",
      "pts"
    ],
    "tag": [
      "合併",
      "Merging"
    ],
    "tips": [
      [
        "黃色箭嘴指住下方有同款招牌嘅位置。",
        "Yellow arrows show a direct match below."
      ],
      [
        "先向下合併，再睇左右。一次合併得 2 分，連兩次得 6 分。",
        "Merges check below first, then either side. One match earns 2 points, two in a chain earn 6."
      ],
      [
        "每行最多六塊，全部滿晒或者夠鐘就收工。",
        "Each column fits six signs. The round ends when all are full or time runs out."
      ]
    ]
  },
  {
    "slug": "sparrow",
    "aiRounds": 15,
    "by": "萬利遊戲",
    "color": "#176b5c",
    "title": [
      "麻雀仔食蛋撻",
      "Sparrow’s Egg Tart Run"
    ],
    "line": [
      "一啖蛋撻，多一隻跟尾雀仔。天台仲有幾多位轉彎？",
      "Every egg tart adds another chick. How long can you weave across the roof?"
    ],
    "how": [
      "上下左右掃，帶麻雀仔食蛋撻。頭 10 秒可以穿過畫面邊緣。避開風扇、自己條尾同升起嘅紅欄，冇晒三粒心或者夠鐘就返巢。",
      "Swipe in four directions to collect egg tarts. Wrap around the edges for the first 10 seconds. Avoid fans, your tail and the red fences. The run ends when time or your three hearts run out."
    ],
    "unit": [
      "個",
      "tarts"
    ],
    "tag": [
      "走位",
      "Steering"
    ],
    "tips": [
      [
        "開局直飛就食到第一個蛋撻，每個加 1 分同 2 秒。",
        "Fly straight to collect your first tart. Each one adds a point and two seconds."
      ],
      [
        "可以用方向鍵轉彎。想掉頭就分兩次轉，唔可以直接向後飛。",
        "Arrow keys work too. Make two turns to reverse direction. You can’t fly straight backwards."
      ],
      [
        "紅欄出現之前有 3 秒預警。雀仔排到 12 隻，最後 8 隻就會飛走。",
        "You get three seconds of warning before the fences close. When your flock reaches 12 birds, the last eight fly off."
      ]
    ]
  },
  {
    "slug": "estate",
    "aiRounds": 12,
    "by": "萬利遊戲",
    "color": "#284377",
    "title": [
      "屋邨熄燈",
      "Estate Lights Out"
    ],
    "line": [
      "晚安邨仲有幾戶未熄燈。撳邊扇窗可以一次過熄晒？",
      "A few flats are still glowing. Which window will put the block to bed?"
    ],
    "how": [
      "撳一扇窗，連同上下左右四個鄰居一齊開關燈。全部熄晒就過一座，限時 20 秒。",
      "Tap a window to switch it and its neighbours above, below, left and right. Turn every light off to clear a block. You have 20 seconds."
    ],
    "tag": [
      "推理",
      "Logic"
    ],
    "unit": [
      "座",
      "blocks"
    ],
    "tips": [
      [
        "第一座撳正中間嗰扇窗就得。之後試吓由角落入手，角落只會影響三戶。",
        "Start by tapping the middle window. A corner changes just three flats, so try those when you need a smaller move."
      ],
      [
        "同一扇窗撳兩次就會還原，斜對面嘅窗唔受影響。",
        "Tapping the same window twice undoes the move. Diagonal neighbours stay as they are."
      ],
      [
        "卡住可以撳「提示」，綠框會圈住下一步。用鍵盤可以撳方向鍵揀窗，空白鍵開關燈。",
        "Stuck? Tap Hint to highlight a useful next move. On a keyboard, choose a window with the arrow keys and press Space to switch it."
      ]
    ]
  },
  {
    "slug": "mail",
    "aiRounds": 16,
    "by": "萬利遊戲",
    "color": "#3156a3",
    "title": [
      "香港分信局",
      "Hong Kong Mail Rush"
    ],
    "line": [
      "一封又一封，港島、九龍、新界分清楚！",
      "Sort the mail for Hong Kong Island, Kowloon and the New Territories."
    ],
    "how": [
      "睇信封嘅顏色同地區，向左掃去港島、向上掃去九龍、向右掃去新界。",
      "Match the letter to its postbox. Swipe left for HK Island, up for Kowloon or right for the New Territories."
    ],
    "unit": [
      "分",
      "points"
    ],
    "tag": [
      "反應",
      "Reflex"
    ],
    "tips": [
      [
        "紅色帆船代表港島，綠色鐘樓代表九龍，藍色山峰代表新界。",
        "Look for a boat on red for HK Island, a clock tower on green for Kowloon and mountains on blue for the New Territories."
      ],
      [
        "開局有 18 秒。每封啱區得 1 分，每連中第 5 封就值 3 分，仲加 1.25 秒。分錯區會斷連勝。",
        "Start with 18 seconds. Each correct letter earns 1 point. Every fifth in a row earns 3 instead and adds 1.25 seconds. A mistake breaks the streak."
      ],
      [
        "短短掃一下就得，唔使拖到郵筒。電腦可以用左、上、右方向鍵。",
        "A short flick is enough. On a keyboard, use the left, up and right arrow keys."
      ]
    ]
  },
  {
    "slug": "bao",
    "aiRounds": 18,
    "by": "萬利遊戲",
    "color": "#096956",
    "title": [
      "點心拉拉鏈",
      "Dim Sum Link"
    ],
    "line": [
      "一手拉晒相同點心，放手上菜！",
      "Join matching bites in one long chain, then lift to serve."
    ],
    "how": [
      "撳住一件點心，上下左右拖去相鄰嘅同款點心。連到兩件或以上就可以放手上菜。",
      "Drag through matching neighbours up, down, left or right. Release a chain of two or more to serve it."
    ],
    "unit": [
      "分",
      "points"
    ],
    "tag": [
      "配對",
      "Matching"
    ],
    "tips": [
      [
        "每件 1 分，一次連到最少 4 件會額外加 3 分。",
        "Each bite earns 1 point. Serve at least four at once for 3 extra points."
      ],
      [
        "開局有 18 秒。一次連到最少 5 件，仲可以加 0.8 秒。",
        "Start with 18 seconds. A chain of five or more adds 0.8 seconds."
      ],
      [
        "想轉彎可以沿路拖返上一件。搵唔到路就留意發光嘅蒸籠。",
        "Drag back one bite to undo a step. If you get stuck, look for the glowing baskets."
      ]
    ]
  },
  {
    "slug": "sampan",
    "aiRounds": 11,
    "by": "萬利遊戲",
    "color": "#0d687f",
    "title": [
      "避風塘打磚",
      "Sampan Breakout"
    ],
    "line": [
      "駕舢舨接住救生圈，彈上去撞散成排彩色貨櫃。",
      "Steer a sampan and bounce the life ring through rows of colourful cargo."
    ],
    "how": [
      "左右拖動舢舨，接住跌落嚟嘅救生圈。每撞散一個貨櫃計一分，限時 20 秒。",
      "Drag left or right to catch the falling ring. Each crate you break scores one point. You have 20 seconds."
    ],
    "tag": [
      "反彈",
      "Bounce"
    ],
    "unit": [
      "個",
      "crates"
    ],
    "tips": [
      [
        "用船中間接，救生圈會直上。用船邊接，就可以斜彈去兩邊。",
        "Catch the ring in the middle to send it straight up. Use the edges to angle it towards the sides."
      ],
      [
        "接唔到會自動再開波，分數照計，倒數唔會停。清晒一批貨櫃就會補貨。",
        "Miss a catch and another ring launches automatically. Your score stays and time keeps running. Clear all the cargo for a fresh load."
      ],
      [
        "電腦可以移動滑鼠，或者用左右方向鍵控制舢舨。",
        "On a computer, move the mouse or steer with the left and right arrow keys."
      ]
    ]
  },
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
      ["一嘢入碗有 100 分，每多試一次少 1 分，最低有 1 分。每粒額外燒賣再加 100 分，張枱擺得落幾多粒就加幾多粒，最多 12 粒。", "A first-try shot earns 100 points. Each extra try costs one point down to a minimum of one. Each extra dumpling adds 100 points, for as many as the table will hold, up to 12."]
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
    "line": ["啱啱出爐嘅菠蘿包，你可以疊到幾多個先冧？", "How many fresh pineapple buns can you balance on one plate?"],
    "how": ["睇住上面個包左右擺，對準下面個包就撳一下放低。第一個要對準隻碟。", "Watch the bun swing and tap anywhere to drop it. Aim for the plate first, then the centre of the bun on top."],
    "tag": ["平衡", "Balance"], "unit": ["個", "buns"],
    "tips": [
      ["白色虛線幫你睇落點。個包落緊嗰陣仲會向前飄少少。", "Use the dotted line to judge the landing. The bun keeps drifting a little as it falls."],
      ["連續幾個偏埋同一邊會越疊越斜。見到「正中」即係對得準。", "Several off-centre drops on the same side can tip the stack. 正中 means you landed squarely."],
      ["每跌一個扣一粒心，接穩咗嘅包照計。跌三次就收工，冇上限，疊得愈高愈難對準。", "A fallen bun costs a heart. The buns already standing still count. Three drops end the game. There is no top: the higher the stack, the harder it is to land."]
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
      ["冇杯數上限，斟到失手三次先收檔。過咗 12 杯，綠色範圍會再收窄。", "There is no limit on glasses: keep pouring until your third miss. Past 12 glasses the green band narrows again."]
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
      ["揀錯或者超時都會扣一粒心。冇關數上限，用晒三粒心先完場。", "A wrong pick or a timeout costs a heart. There is no last round: play on until all three hearts are gone."]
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
  {slug:'cans',color:'#1f3f8a',title:['西瓜波掃罐','Can Sweep'],line:['用木板把西瓜波彈上去，掃走一排排汽水罐。','Bounce the ball off your board and clear row after row of cans.'],
    how:['左右拖動木板接住西瓜波，打走上面的汽水罐；銀色罐要打兩下。新的一排會不停壓下來，罐堆到紅線就結束，漏接三次也結束。','Drag the board left and right to keep the ball in play and knock out the cans above. Silver cans take two hits. New rows keep pressing down: the game ends when the cans reach the red line, or when you miss the ball three times.'],unit:['個罐','cans'],tag:['彈波','Bounce'],
    tips:[['波打中木板越邊的位置，彈出去的角度越斜；想打邊上的罐就用板邊接。','The nearer the edge of the board the ball lands, the wider it flies. Catch it on the edge to reach cans at the side.'],
      ['先打穿一條直路，讓波走到罐堆上面彈來彈去，一次可以清很多。','Open a channel first. A ball that gets above the cans bounces around up there and clears a lot at once.'],
      ['分數越高，新一排來得越快，由 7.5 秒一排縮到最快 3.4 秒；波也越來越快，木板會慢慢變窄。','The higher the score, the sooner a new row arrives: from one every 7.5 seconds down to one every 3.4. The ball speeds up and the board slowly narrows too.']]},
  {slug:'goldfish',color:'#1f6fae',title:['撈金魚','Goldfish Scoop'],line:['紙網一濕就會慢慢爛，看準一群魚才落網。','A paper net weakens the moment it is wet. Wait for a group of fish before you dip.'],
    how:['按住畫面把紙網放進水裡，放手就撈起圈內的魚：金色 1 分、紅白色 2 分、黑色 3 分。紙網在水裡會一直損耗，魚越重損耗越多；一網撈到幾條會補回一些。紙網爛了就換一個，三個都爛了就結束。','Press to dip the paper net and let go to lift out the fish inside the ring: gold 1 point, red and white 2, black 3. The paper wears all the time it is in the water, and heavier fish wear it more; lifting several fish in one go wins some back. A torn net is replaced, and the game ends when the third one tears.'],unit:['分','points'],tag:['看準','Judgement'],
    tips:[['魚喜歡結伴游。等兩三條游到一起才落網，紙網可以用很久。','Fish like company. Wait until two or three swim together before you dip, and a net lasts a long time.'],
      ['網一落水魚就會避開，所以要落在魚正要游過去的位置；分數越高，魚游得越快、避得越急。','Fish shy away as soon as the net is in the water, so dip where they are about to be. The higher the score, the faster they swim and the quicker they dodge.'],
      ['紙網快爛的時候不要撈黑色大魚：太重會直接扯爛，魚也走掉。撈空一次同樣會損耗紙網。','When the paper is nearly gone, leave the big black fish alone: too much weight tears the net and the fish get away. An empty scoop wears the paper too.']]},
  {slug:'slipper',color:'#6b4fa0',title:['打小人','Slipper Smash'],line:['拖鞋在手，見小人就打。','Slipper in hand. Smack every paper villain.'],
    how:['點一下冒出來的小人，用拖鞋打走它。金色的貴人不要打；小人跑掉或打中貴人，都會少一顆心。','Tap the paper villains as they pop up. Leave the golden ones alone. A villain that gets away, or a golden one you hit, costs a heart.'],unit:['分','points'],tag:['反應','Reflex'],
    tips:[['白色小人打一下就走；深色的要打兩下，值 2 分，15 分後才出現。','Pale villains go in one hit. Dark ones take two hits and are worth 2; they appear from 15 points.'],
      ['金色貴人自己會走，不理它不會扣心。','Golden figures leave by themselves. Ignoring them costs nothing.'],
      ['打空不扣心，所以寧可快手。分數越高，小人停留得越短。','A swing at nothing costs nothing, so be quick. The higher your score, the less time each villain stays.']]},
  {slug:'claw',color:'#5a3fa8',title:['夾公仔','Claw Catch'],line:['爪會左右擺，看準就落爪。','The claw swings. Drop it at the right moment.'],
    how:['爪自己左右擺，點一下就落爪。夾到公仔 1 分，金色公仔 3 分；夾空或者夾到榴槤，少一顆心。','The claw swings by itself; tap to drop it. A toy is 1 point and a golden toy is 3. An empty claw, or a durian, costs a heart.'],unit:['分','points'],tag:['看準','Aim ahead'],
    tips:[['輸送帶一直向左走，爪落到底要半秒多，所以要瞄公仔的左邊一點。','The belt keeps moving left and the claw takes just over half a second to reach it, so aim a little to the left of the toy.'],
      ['4 分之後會有榴槤混在公仔之間，夾到會少一顆心。','From 4 points, durians ride the belt among the toys. Grabbing one costs a heart.'],
      ['分數越高，爪擺得越快，輸送帶也走得越快。','As your score rises, the claw swings faster and the belt speeds up.']]},
  {slug:'boba',color:'#6b3f1d',title:['射波波','Boba Pop'],line:['瞄準發射，三粒同色珍珠連在一起就會爆。','Aim, fire, and pop three pearls of the same colour.'],
    how:['按住畫面瞄準，放手就射出一粒珍珠，可以借兩邊杯壁反彈。三粒或以上同色珍珠相連就會爆開，每粒 1 分；沒有東西掛住的珍珠會一齊跌下來，同樣計分。每射幾粒，上面會多壓下一行；珍珠堆到紅線就結束。','Press and aim, then let go to fire a pearl; you can bank it off the sides of the cup. Three or more pearls of one colour joined together pop for 1 point each, and any pearls left hanging from nothing fall too and score the same. Every few shots a new row presses down from the top. The game ends when the pearls reach the red line.'],unit:['粒','pearls'],tag:['瞄準','Aim'],
    tips:[['虛線顯示珍珠會飛到哪裡，圓圈是它最後停的位置。','The dotted line shows where the pearl will fly, and the ring shows where it will come to rest.'],
      ['打掉上面的珍珠，下面掛著的會整串跌下來，比逐粒打快得多。','Pop pearls higher up and everything hanging below them falls in one go, which is far quicker than picking them off.'],
      ['右下角的圓點是還可以射幾粒才加一行：開頭 7 粒，60 分後 6 粒，200 分後 5 粒。40 分後多一種顏色，140 分後再多一種；把珍珠全部清光另加 10 分。','The dots at the bottom right count the shots left before a new row: 7 at first, 6 after 60 points and 5 after 200. A fifth colour joins after 40 points and a sixth after 140. Clearing every pearl is worth 10 more.']]},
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
  {slug:'junction',color:'#2f7a4a',title:['指揮交通','Traffic Duty'],line:['一個路口，四條行車線，你來管燈號。','One junction, four lanes of traffic, and you work the lights.'],
    how:['點一下就轉燈：直路和橫路輪流行。黃格裡還有車的時候轉燈，另一邊的車衝出來就會撞車；讓排頭的車等太久也會扣一顆心。每有一輛車過了路口得 1 分，扣完三顆心就結束。','Tap to switch the lights between the two roads. Switch while a car is still in the yellow box and the cross traffic will hit it; leave the car at the front of a queue waiting too long and you lose a heart as well. Every car that clears the junction scores 1 point. The game ends when three hearts are gone.'],unit:['輛車','cars'],tag:['調度','Control'],
    tips:[['轉燈之前先看黃格：最後一輛車出了黃格才轉，就不會撞。','Look at the yellow box before you switch. Wait until the last car is out of it and nothing can crash.'],
      ['排頭的車旁邊出現黃色感嘆號就是等急了，變紅之前要放行。','A yellow exclamation mark beside the first car in a queue means it is running out of patience. Let it go before the mark turns red.'],
      ['車會越來越密，司機的耐性由 9 秒慢慢減到 3.2 秒，所以後段要轉得更勤。用鍵盤可以按空白鍵轉燈。','Traffic gets heavier and drivers’ patience falls from 9 seconds to 3.2, so you have to switch more often later on. On a keyboard, press Space to switch.']]},
  {slug:'cross',color:'#455a8a',title:['過馬路','Cross the Road'],line:['的士、小巴、巴士不停駛過，看準空位向前走。','Taxis, minibuses and buses keep coming. Step through the gaps.'],
    how:['點一下（或按空白鍵）向前走一步，每走一步得 1 分。被車撞到，或者時間條用完，就結束。','Tap, or press Space, to take one step forward. Every step is a point. Being hit, or letting the time bar run out, ends the round.'],unit:['步','steps'],tag:['過路','Crossing'],
    tips:[['每四步有一段行人路，可以停下來看清楚再走。','Every fourth step is pavement, where you can stop and look before going on.'],
      ['時間條最多存 12 秒，每走一步加 0.9 秒；停太久會用完。','The time bar holds up to 12 seconds and each step adds 0.9. Stand still too long and it runs out.'],
      ['分數越高車開得越快，但兩部車之間一定留有夠你走過去的空位。','Traffic speeds up as you score, but the space between two vehicles always leaves time to step through.']]},
  {slug:'drip',color:'#2c6fbb',title:['避開冷氣水','Mind the Drip'],line:['夏天走在街上，頭頂那一滴最難防。','Summer streets, leaky air conditioners. Stay dry.'],
    how:['左右拖動（或按左右鍵）閃避水滴。拿到凍檸茶加 5 分，雨傘可以擋一次。','Drag, or use the arrow keys, to dodge. Iced lemon tea is worth 5 points; an umbrella blocks one hit.'],unit:['分','points'],tag:['閃避','Dodge'],
    tips:[['冷氣機一震就是快滴水，看上面比看水滴更快。','A unit shakes just before it drips. Watching the units is faster than watching the drops.'],
      ['差不多一半水滴會瞄準你頭頂那一部，站著不動最危險。','Nearly half the drops aim at the unit above your head, so standing still is the riskiest move.'],
      ['每滴落地的水 1 分；玩到 22 秒後，有時會兩滴一起來。','Every drop that hits the ground is a point. After 22 seconds, two can fall at once.']]},
  {slug:'scaffold',color:'#b5892a',title:['搭棚師傅','Scaffold Climber'],line:['沿著竹棚向上爬，左閃右避，趕在天黑前爬得越高越好。','Climb the bamboo scaffold, dodging left and right, as high as you can before dark.'],
    how:['點畫面左邊或右邊，師傅就在那一邊向上爬一層。那一層有冷氣機、招牌或花架伸出來就會撞到，馬上結束。上面的日光條會不停減少，每爬一層補回一點，用完也結束。','Tap the left or right half of the screen and the worker climbs one level on that side. If an air conditioner, a sign or a plant shelf sticks out there, he hits it and the game ends at once. The daylight bar at the top keeps draining and each level climbed wins a little back; the game also ends when it is empty.'],unit:['層','levels'],tag:['手速','Speed'],
    tips:[['只需要看上面一層：東西在左就點右，在右就點左，沒有東西就隨便。','Only the next level up matters. If something sticks out on the left, tap right; on the right, tap left; nothing there, either will do.'],
      ['爬得越高日光減得越快，後段要越點越快才撐得住。','Daylight drains faster the higher you get, so you have to tap faster and faster to hold on.'],
      ['用鍵盤可以按左右方向鍵或者 A、D。','On a keyboard, use the left and right arrow keys or A and D.']]},
  {slug:'fireworks',color:'#3b2a8c',title:['維港煙花','Harbour Fireworks'],line:['煙花升到最高點，點一下讓它開花。','Tap each rocket at its peak and light up the harbour.'],
    how:['煙花升空時點它，讓它爆開。升到光圈那個最高點才點有 2 分，早一點點 1 分。三枚沒有開花就結束。','Tap a rocket as it climbs to set it off. At the top, inside its ring, scores 2; earlier scores 1. Three duds end the round.'],unit:['分','points'],tag:['時機','Timing'],
    tips:[['光圈會一直縮小，圈線變粗就是到了最高點。','The ring keeps shrinking. When its line turns thick, the rocket is at its peak.'],
      ['煙花在最高點只停留一瞬間，之後就會熄滅下墜。','A rocket hangs at the top only for a moment, then fizzles and falls.'],
      ['分數越高，煙花升得越快，也放得越密。','As your score climbs, rockets rise faster and launch closer together.']]},
  {slug:'buns',color:'#8e2f6b',title:['搶包山','Bun Scramble'],line:['包山上的平安包掉下來，用紅白藍袋接住。','Lucky buns tumble off the tower. Catch them in the bag.'],
    how:['左右拖動（或按左右鍵）移動袋子接包。平安包 1 分，金包 3 分。接不到平安包，或者接到燒焦包，會少一顆心。','Drag left and right, or use the arrow keys, to move the bag. A lucky bun is 1 point and a golden bun is 3. Dropping a lucky bun, or catching a burnt one, costs a heart.'],unit:['分','points'],tag:['接住','Catch'],
    tips:[['金包掉得比較快，接不到也不會扣心。','Golden buns fall faster, and missing one costs nothing.'],
      ['8 分之後會有冒煙的燒焦包，讓它掉在地上就可以。','From 8 points, smoking burnt buns appear. Just let them hit the ground.'],
      ['下一個包不會掉在袋子趕不到的地方，所以每個平安包都趕得及接。','The next bun never falls further away than the bag can travel in time, so every lucky bun can be reached.']]},
  {slug:'rps',color:'#14633a',title:['包剪揼','Rock Paper Rush'],line:['不一定要贏：看清楚指示，叫你輸就要輸。','You do not always have to win. Read the order: if it says lose, lose.'],
    how:['上面是對手出的拳和這一題的指示：「贏佢」就出贏對手的拳，「輸畀佢」就故意出輸的，「打和」就出一樣的。在時間條用完之前點下面三個拳之一。答對 1 分，答錯或者太慢扣一顆心，扣完三顆就結束。','The top shows the other hand and the order for this round: WIN means play the hand that beats it, LOSE means lose on purpose, and DRAW means play the same. Tap one of the three hands below before the time bar runs out. A right answer scores 1 point; a wrong or late one costs a heart, and three lost hearts end the game.'],unit:['題','rounds'],tag:['反應','Reflex'],
    tips:[['背景顏色跟指示走：綠色要贏，紅色要輸，藍色打和。先看顏色會快很多。','The background follows the order: green to win, red to lose, blue to draw. Reading the colour first is much quicker.'],
      ['頭 5 題一定是贏；之後加入輸，20 分後加入打和，35 分後下面三個拳的位置每題都會調亂。','The first 5 rounds are always WIN. LOSE joins after that, DRAW after 20 points, and from 35 points the three hands below change places every round.'],
      ['每題的時間由 2.6 秒開始一直縮短。用鍵盤可以按 1、2、3 或者左、下、右方向鍵。','Time per round starts at 2.6 seconds and keeps shrinking. On a keyboard use 1, 2, 3 or the left, down and right arrow keys.']]},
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
  {slug:'pinwheel',color:'#8a1a26',title:['轉運風車','Lucky Pinwheel'],line:['風車轉個不停，把彩旗一支一支插上去。','The pinwheel never stops. Pin the flags on one by one.'],
    how:['點一下把彩旗射上轉動中的風車。插中空位得 1 分；撞到已經插好的旗就扣一顆心。插夠數目會換一個更快的風車，扣完三顆心就結束。','Tap to shoot a flag onto the spinning pinwheel. A flag that lands in a free spot scores 1 point; one that hits a flag already there costs a heart. Fill the wheel and a faster one takes its place. The game ends when three hearts are gone.'],unit:['支旗','flags'],tag:['時機','Timing'],
    tips:[['旗只會插在風車正下方，所以要看的是正下方那個位置轉到空位沒有。','A flag always lands at the bottom of the wheel, so watch for a free gap coming round to that point.'],
      ['點得太密，兩支旗會互相撞到；每支之間留一點距離。左下角的圓點是這個風車還要插幾支。','Tap too quickly and two flags clash with each other, so leave a little room between them. The dots at the bottom left count the flags this wheel still needs.'],
      ['灰色的旗是一開始就插好的。第 4 個風車起會突然反方向轉，第 6 個起忽快忽慢。','Grey flags are there from the start. From the fourth wheel on it may suddenly reverse, and from the sixth its speed rises and falls.']]},
  {slug:'plane',color:'#1f6fb5',title:['紙飛機','Paper Plane'],line:['紙飛機穿過舊區的招牌和唐樓。','Fly a paper plane between shop signs and old tenements.'],
    how:['按住上升，放手下滑，穿過招牌和唐樓之間的空隙。每過一個空隙 1 分，吃到利是 2 分。撞到就結束。','Hold to climb and let go to glide down through the gap between each sign and tenement. Each gap is 1 point and a red packet is 2. Any crash ends the round.'],unit:['分','points'],tag:['飛行','Flying'],
    tips:[['飛機有慣性：快到空隙之前就要開始按或者放。','The plane carries momentum, so start climbing or gliding before you reach the gap.'],
      ['利是不一定在順路的高度，太勉強就不要拿。','Red packets are not always on your line. Leave the ones that are too far off.'],
      ['分數越高飛得越快，空隙也越來越窄，最窄大約是開始時的六成。','The plane flies faster as you score, and the gap narrows to a little under two-thirds of its starting size.']]},
  {slug:'colour',color:'#d9480f',title:['三秒記色','Colour Memory'],line:['看三秒，然後憑記憶把顏色調出來。','Look for three seconds, then mix it from memory.'],
    how:['記住出現的顏色，再用色板和色條調出來。每題最高 100 分，題數沒有上限；第三次低過及格線就結束。','Remember the colour, then mix it with the pad and the hue bar. Up to 100 points a round, with no limit on rounds: the third round under the pass mark ends the game.'],unit:['分','points'],tag:['眼力','Eye'],
    tips:[['先用色條定好是哪一種顏色，再在色板調深淺和鮮豔度。','Pick the hue on the bar first, then set brightness and saturation on the pad.'],
      ['分數按眼睛看到的差別計算，不是按數字差多少。','Scores follow how different the colours look to the eye, not how far apart the numbers are.'],
      ['及格線由 50 分開始，每題升 3 分，最高 92 分。','The pass mark starts at 50 and climbs 3 points a round, up to 92.']]},
  {slug:'hopscotch',color:'#6f7269',title:['跳飛機','Hopscotch'],line:['粉筆格一行一行湧過來，跟著格仔跳，不要踩空。','Chalk squares come row after row. Hop on each one and do not miss.'],
    how:['由最低的一行開始，點有粉筆格的那一欄，小朋友就跳上去；一行有兩格就兩格都要點。跳第一下之後地面會開始向下移，而且越來越快。點錯欄，或者讓一行沒跳就過了紅線，都扣一顆心，扣完三顆就結束。','Starting with the lowest row, tap the column that has a chalk square and the kid hops onto it; a row with two squares needs both. After the first hop the ground starts moving down, faster and faster. Tapping the wrong column, or letting a row pass the red line unhopped, costs a heart. Three lost hearts end the game.'],unit:['行','rows'],tag:['節奏','Rhythm'],
    tips:[['不用等格仔來到腳邊：只要是最低的一行，在畫面上面也可以先跳。','There is no need to wait for a row to reach your feet. As long as it is the lowest one, you can hop on it while it is still high up.'],
      ['15 分之後會出現兩格的行，兩格先點哪一格都可以。','Rows with two squares start after 15 points. Tap the two in either order.'],
      ['用鍵盤可以按 1、2、3，或者左、下、右方向鍵，對應左、中、右三欄。','On a keyboard use 1, 2 and 3, or the left, down and right arrow keys, for the left, middle and right columns.']]},
  {slug:'typhoon',color:'#2f5f8f',title:['十號風球','Typhoon No. 10'],line:['風雨從四面八方來，一把傘擋得住嗎？','Wind and rain from every side. One umbrella.'],
    how:['拖動手指或移動滑鼠（或按左右鍵）轉動雨傘，擋住吹來的雨水和雜物。每擋一件 1 分，被打中三次就結束。','Drag, move the mouse or use the arrow keys to turn the umbrella and block whatever blows in. Each block is a point. Three hits and the round is over.'],unit:['分','points'],tag:['防守','Defence'],
    tips:[['不論從哪一邊來，東西飛到你身邊所需的時間都一樣。','Whichever side it comes from, everything takes the same time to reach you.'],
      ['10 分後，有時一件剛到，對面又來一件，要快轉半圈。','From 10 points, one is sometimes followed by another from the opposite side. Be ready to swing half a turn.'],
      ['分數越高，雨傘會慢慢變窄，東西也來得更快。','As your score climbs the umbrella slowly narrows and things arrive faster.']]},
  {slug:'boat',color:'#1c6fa8',title:['龍舟競渡','Dragon Boat'],line:['跟住鼓聲落槳，齊就快。','Paddle on the drum beat. Together is faster.'],
    how:['光圈合上鼓的一刻點一下。合拍 1 分，很準 2 分，連續 8 拍之後很準有 3 分。漏拍或者亂拍會扣體力，體力用完就結束。','Tap as the ring closes on the drum. On the beat is 1 point, dead on is 2, and after 8 beats in a row dead on is 3. A missed beat or an off-beat tap drains stamina, and the round ends when it runs out.'],unit:['分','points'],tag:['節奏','Rhythm'],
    tips:[['開了聲音會聽到鼓聲，聽住拍子比看光圈更準。','With sound on you hear the drum; following the beat by ear is more accurate than watching the ring.'],
      ['很準的一拍會回一點體力；漏一拍扣得最多。','A dead-on stroke gives a little stamina back. A missed beat costs the most.'],
      ['分數越高鼓點越密，由每拍 0.8 秒加快到 0.42 秒。','The drum speeds up with your score, from a beat every 0.8 seconds down to 0.42.']]},
  {slug:'doors',color:'#b3261e',title:['車門即將關上','Doors Closing'],line:['嘟嘟嘟——這班車，趕得上嗎？','Beep beep beep. Can you make this train?'],
    how:['車門開夠闊時點一下衝進去。越極限越高分，撞到門就完了。','Tap to dash in while the doors are wide enough. Tighter gaps score more. Hit the door and it is over.'],unit:['分','points'],tag:['膽量','Nerve'],
    tips:[['跑到車門要一點時間，要比你想的早一點出發。','The dash takes a moment, so go slightly earlier than feels right.'],
      ['門縫越窄分數越高：寬鬆 1 分，緊一點 2 分，剛好擠得過 3 分。','Tighter gaps pay more: 1 point for an easy one, 2 for a close one, 3 for a squeeze.'],
      ['車門開關五次還不上車，列車就開走。第七班車起，車門會忽快忽慢。','Wait through five door cycles and the train leaves. From the seventh train on, the doors change pace.']]},
  {slug:'mirror',color:'#31405e',title:['八卦鏡借光','Borrowed Sunlight'],line:['轉動天井裡的鏡子，把陽光一路反射到花盆。','Turn the mirrors in the yard and bounce the sunlight all the way to the flowerpot.'],
    how:['陽光由上面的太陽直射下來，碰到鏡子就轉彎。點一下鏡子可以把它轉向另一邊。光照到花盆就會開花：光線反射了多少次就得多少分，並加時間。時間用完就結束。','Sunlight shines straight down from the sun at the top and turns wherever it meets a mirror. Tap a mirror to lean it the other way. When the light reaches the pot it flowers: you score one point for every bounce the light made, and win some time. The game ends when time runs out.'],unit:['分','points'],tag:['解謎','Puzzle'],
    tips:[['由太陽開始跟著光線走：光在哪一面鏡走錯方向，就先轉那一面。','Follow the beam from the sun. Wherever it first goes the wrong way, that is the mirror to turn.'],
      ['不是每面鏡都用得著，有些是擺來擾亂的。','Not every mirror is needed. Some are only there to mislead you.'],
      ['天井由 5×6 格加到 6×8 格，要轉彎的次數由 2、3 次加到最多 8 次；每過一關加的時間會越來越少。','Yards grow from 5×6 to 6×8 and the bends needed from 2 or 3 up to 8. Each yard solved adds a little less time than the one before.']]},
  {slug:'lion',color:'#b71c1c',title:['舞獅採青','Lion on the Poles'],line:['梅花樁上一步一步跳，跳得準才採到青。','Leap from pole to pole. Land true to pluck the greens.'],
    how:['按住蓄力，放手就跳：按得越久，跳得越遠。跳上前面的樁得分，踏空就結束。','Hold to charge and let go to jump: the longer you hold, the farther you leap. Land on a pole ahead to score. Miss and the round is over.'],unit:['分','points'],tag:['跳躍','Jump'],
    tips:[['落在樁頂白色的中間位是「正中」，有 2 分；其餘位置 1 分。','Landing on the white middle of a pole is a centre landing worth 2. Anywhere else is 1.'],
      ['樁上面吊著生菜時，正中落地就是「採青」，有 4 分。','When a lettuce hangs above a pole, a centre landing plucks it for 4 points.'],
      ['可以一次跳過一根樁。越後面，樁越窄，距離越遠。','You may leap over a pole. Further on, poles get narrower and farther apart.']]},
  {slug:'order',color:'#2a7a5e',title:['記住落單','Order Up'],line:['客人講一次，你要跟足次序落單。','The customer says it once. Repeat the order in the same sequence.'],
    how:['先看客人順序點了甚麼，然後照同一個次序點一次。每過一關多一樣，點錯一樣就結束。','Watch what the customer orders, then tap the same items in the same sequence. Each round adds one more item. One wrong tap ends the game.'],unit:['張單','orders'],tag:['次序','Sequence'],
    tips:[['每樣食物亮起時有自己的音調，聽聲也記得住。','Each item plays its own note when it lights up, so you can remember by ear as well.'],
      ['次序越長，讀得越快：由每樣約半秒，加快到約四分一秒。','The longer the order, the faster it is read out: from about half a second per item down to about a quarter.'],
      ['鍵盤可以按 1 至 6 落單，位置同畫面一樣由左至右、由上至下。','On a keyboard, keys 1 to 6 match the buttons from left to right, top to bottom.']]},
  {slug:'dimsum',color:'#b5521d',title:['點心分籠','Dim Sum Sorter'],line:['白色放左，黃色放右，手要快。','White ones left, yellow ones right. Be quick.'],
    how:['點畫面左邊或右邊（或按左右鍵），把最下面那件點心放進對的蒸籠。放對加時間，放錯扣 2.5 秒，時間用完就結束。','Tap the left or right side, or press the arrow keys, to send the bottom piece to the right basket. A right one adds time, a mistake costs 2.5 seconds, and the round ends when time runs out.'],unit:['件','pieces'],tag:['分類','Sorting'],
    tips:[['每個蒸籠下面的牌子畫著它收哪幾款，拿不準就看牌子。','The card under each basket shows what belongs there. Check it when unsure.'],
      ['放滿 12 件之後，兩個蒸籠會不時換邊；牌子變黃就是剛換了。','After 12 pieces the baskets swap sides now and then. The cards flash yellow when they do.'],
      ['25 件之後多了叉燒包和蛋撻：叉燒包跟蝦餃一邊，蛋撻跟燒賣一邊。','From 25 pieces, buns and egg tarts join in: buns go with the shrimp dumplings, tarts with the siu mai.']]},
  {slug:'alley',color:'#2c3550',title:['後巷搵魚','Alley Maze'],line:['後巷彎彎曲曲，貓仔要趕在時間用完前找到那碟魚。','The back alleys twist and turn. Get the cat to its fish before time runs out.'],
    how:['手指拖到哪裡，貓仔就沿著通路走到哪裡，也可以用方向鍵。走到那碟魚得 3 分並加時間，路上的魚蛋每粒 1 分。迷宮會越來越大，時間用完就結束。','The cat follows your finger along the open paths; arrow keys work too. Reaching the plate of fish scores 3 points and adds time, and each fishball on the way is 1 point. The mazes keep growing. The game ends when time runs out.'],unit:['分','points'],tag:['迷宮','Maze'],
    tips:[['貓仔由左上角出發，魚一定在右下角：大方向是向右向下。','The cat starts at the top left and the fish is always at the bottom right, so the general way is right and down.'],
      ['迷宮裡有環路，不一定要走回頭；走進死胡同就退回上一個路口。','The mazes have loops, so there is often another way round. If you hit a dead end, go back to the last turning.'],
      ['迷宮由 6×8 格一路加到 10×13 格；每過一個加的時間會越來越少，魚蛋太遠就不要勉強拿。','Mazes grow from 6×8 to 10×13. Each one adds a little less time than the last, so leave a fishball that is too far out of the way.']]},
  {slug:'waffle',color:'#b26a00',title:['雞蛋仔出爐','Egg Waffle Rush'],line:['幾個爐一起開，哪一底先熟？','Several irons going at once. Which one is done first?'],
    how:['圓圈變綠就點那個爐，把雞蛋仔取出來。太早取沒有分，燒焦會少一顆心。','Tap an iron when its ring turns green to take the waffle out. Too early scores nothing. A burnt one costs a heart.'],unit:['分','points'],tag:['多工','Multitask'],
    tips:[['綠圈快走完才取是「金黃」，有 2 分；早一點取 1 分。','Wait until the green ring is almost done for a golden waffle worth 2. Earlier is worth 1.'],
      ['圓圈變紅還來得及：這時取出不扣心，只是沒有分。','A red ring can still be saved: taking it out then costs no heart, it just scores nothing.'],
      ['開頭有四個爐，10 分後六個爐全開，而且越烤越快。','You start with four irons. All six open at 10 points, and they cook faster as you go.']]},
  {slug:'puddle',color:'#27508a',title:['跳水氹','Puddle Jump'],line:['落雨天趕路，水氹、雪糕筒、招牌都要避。','A rainy dash past puddles, cones and low signs.'],
    how:['點一下跳，空中可以再跳一次；按住會跳得高一點。跳過水氹和雪糕筒，招牌就要留在地面從下面過。每過一樣得 1 分，撞到三次就結束。','Tap to jump, and once more in the air; hold for a higher jump. Jump over puddles and cones, but stay on the ground to pass under a hanging sign. Each one passed is a point, and three hits end the round.'],unit:['分','points'],tag:['跑酷','Runner'],
    tips:[['12 分之後才有吊低的招牌，見到「小心」就不要跳。','Low hanging signs only appear from 12 points. When you see one, do not jump.'],
      ['撞到之後有 1 秒不會再扣心，趁這段時間站穩。','After a hit you cannot lose another heart for 1 second. Use it to recover.'],
      ['越後面跑得越快，最快是開始時的兩倍；障礙之間相隔的時間不變。','You run faster and faster, up to twice the starting speed, while the time between obstacles stays the same.']]},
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
  {slug:'kite',color:'#1a69b8',title:['放紙鳶','Kite Flyer'],line:['風帶飄到哪，紙鳶就跟到哪。','Keep the kite in the moving band of wind.'],
    how:['按住收線，紙鳶上升；放手就下降。紙鳶留在風帶裡，每半秒得 1 分；離開風帶，線會越來越鬆，鬆到底就結束。','Hold to pull the line and the kite rises; let go and it sinks. While the kite stays in the wind you score a point every half second. Outside it the line goes slack, and the round ends when it is fully slack.'],unit:['分','points'],tag:['跟風','Tracking'],
    tips:[['線由全滿到完全鬆掉大約要 3 秒，回到風帶裡會慢慢收緊。','A full line takes about 3 seconds to go slack, and tightens again slowly once you are back in the wind.'],
      ['10 分之後有雀仔橫飛過，撞到會一下子鬆掉三成線。','From 10 points birds fly across. Hitting one takes away nearly a third of the line at once.'],
      ['分數越高，風帶越窄，飄得也越快。','The band of wind gets narrower and drifts faster as your score rises.']]},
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
  {slug:'light',color:'#23704a',title:['綠公仔','Green Man'],line:['綠公仔一亮就走，快過全街人。','Go the instant the green man lights up.'],
    how:['等紅公仔轉綠，綠公仔一亮就點。夠快得 1 分，0.22 秒內得 2 分。紅燈時點了，或者反應太慢，會少一顆心。','Wait for the red man to turn green and tap the moment it does. Quick enough is 1 point and under 0.22 seconds is 2. Tapping on red, or reacting too slowly, costs a heart.'],unit:['分','points'],tag:['起步','Reflex'],
    tips:[['綠燈亮起後可以用的時間，由 0.7 秒逐步縮到 0.28 秒。','The time you get after the green man appears shrinks from 0.7 seconds to 0.28.'],
      ['5 分之後，紅公仔有時會閃一下再亮回紅色，那不是綠燈。','From 5 points, the red man sometimes flickers and comes back red. That is not a green light.'],
      ['每次等多久都不同，由 1.1 秒到 3.2 秒，不要靠估。','The wait is different every time, between 1.1 and 3.2 seconds, so do not guess.']]},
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
  {slug:'lift',color:'#6b5a3a',title:['升降機','Lift Rush'],line:['六層樓，一部升降機，人人都趕時間。','Six floors, one lift, and everyone is in a hurry.'],
    how:['點樓層叫升降機過去。乘客頭上的字是他要去的樓層，送到得 1 分。有人等太久走了，會少一顆心。','Tap a floor to send the lift there. The label above each rider is the floor they want; delivering one is a point. A rider who waits too long leaves, and that costs a heart.'],unit:['人','riders'],tag:['調度','Routing'],
    tips:[['升降機最多載 4 人；到了樓層先落客再上客。','The lift holds 4 riders. At each floor riders get out first, then others get in.'],
      ['乘客腳下的橫條是耐性，變紅就快要走。上了升降機之後就不會再計。','The bar under each rider is their patience; red means they are about to leave. It stops counting once they are in the lift.'],
      ['升降機行駛途中可以改去別的樓層。鍵盤按 G、1 至 5，或者上下鍵。','You can change the destination while the lift is moving. On a keyboard use G, 1 to 5, or the up and down keys.']]},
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
  {slug:'tray',color:'#9c2a1e',title:['托盤功夫','Tray Balance'],line:['一手托住成疊蒸籠，穿過茶樓人群。','Carry a tower of steamers through a busy tea house.'],
    how:['左右移動手（拖動或按左右鍵），讓手一直留在最頂那一籠的正下方。每撐 3 秒送到一枱，得 1 分。蒸籠倒了就結束。','Move your hand left and right, by dragging or with the arrow keys, to keep it under the top steamer. Every 3 seconds you hold on, a table is served for 1 point. The round ends when the stack topples.'],unit:['枱','tables'],tag:['平衡','Balance'],
    tips:[['蒸籠向哪邊倒，手就要追過去多一點，把它「接」回來。','Whichever way the stack leans, move your hand a little past it to bring it back.'],
      ['不時有人擦身而過撞你一下，見到「借借！」就準備救。','Someone brushes past now and then and knocks the stack. When you see “Coming through!”, get ready to save it.'],
      ['每 4 分多一籠，最多 9 籠；分數越高，蒸籠倒得越急。','Every 4 points adds a steamer, up to 9, and the stack falls away faster the higher your score.']]},
  {slug:'headcount',color:'#3f6fa8',title:['車上幾多人','How Many on Board'],line:['上上落落，最後車上還有多少人？','People get on, people get off. How many are left?'],
    how:['先記住開車時車上的人數，再數著上車和下車的人，最後選出車上有多少人。答錯會少一顆心。','Note how many are on board at the start, keep count as people get on and off, then pick how many are on the tram. A wrong answer costs a heart.'],unit:['班','trams'],tag:['數數','Counting'],
    tips:[['左邊車門只上車，右邊車門只下車。','The left door is only for getting on, the right door only for getting off.'],
      ['第五班車起，會有路人從車前走過。他們沒有上車，不要數。','From the fifth tram, passers-by walk across in front. They never board, so do not count them.'],
      ['每答對一班，下一班上落的人就多一個，走得也更快。','Each correct tram adds one more person to the next and makes everyone walk faster.']]},
  {slug:'mop',color:'#245fa8',title:['一筆洗地','One-Stroke Mop'],line:['每格只可以拖一次，一筆洗完整個舖位。','Mop every tile exactly once, in one stroke.'],
    how:['由藍點開始拖動地拖，走過每一格未洗的地板，每格只可以走一次。拖回上一格可以退一步，點之前走過的格可以退回那裡。全部洗完得 1 分並加時間，時間用完就結束。','Drag the mop from the blue dot across every dirty tile, visiting each one only once. Drag back onto the previous tile to undo a step, or tap an earlier tile to go back to it. Finishing a room scores 1 point and adds time; the game ends when time runs out.'],unit:['間','rooms'],tag:['一筆畫','One line'],
    tips:[['每一間都一定有解。走進死胡同就退幾步，不用重來。','Every room can be finished. If you reach a dead end, step back a few tiles; no need to restart.'],
      ['先看哪些格只有一個出入口，其中一格通常就是終點。','Look for tiles with only one way in. One of them is usually where the stroke has to end.'],
      ['房間由 4×4 開始，之後是 4×5、5×5，9 分後是 5×6；洗完一間加 5 至 11 秒。','Rooms start at 4×4, then 4×5 and 5×5, and from 9 points 5×6. Finishing one adds 5 to 11 seconds.']]},
  {slug:'ferry',color:'#3d3a8c',title:['小輪泊岸','Dock the Ferry'],line:['開船容易，停得準才是功夫。','Setting off is easy. Stopping on the mark is the skill.'],
    how:['按住開動引擎，放手讓船慢慢滑行。把船身的黃色箭嘴停在碼頭的黃色範圍內，停定就算泊好。衝過頭扣 5 秒，時間用完就結束。','Hold to run the engine and let go to coast. Stop the yellow arrow on the ferry inside the pier’s yellow zone and hold still to dock. Overshooting costs 5 seconds, and the round ends when time runs out.'],unit:['分','points'],tag:['控制','Control'],
    tips:[['船不會立刻停。全速時放手還會滑行一大段，要提早放手。','The ferry does not stop at once. At full speed it glides a long way after you let go, so release early.'],
      ['停在中間的綠色部分是「正中」，有 2 分；其餘黃色範圍 1 分。','Stopping on the green middle is dead centre, worth 2. The rest of the yellow zone is worth 1.'],
      ['4 分後會有逆流把船往回推，要輕輕點引擎才停得住。越後面，碼頭越窄。','From 4 points a head current pushes the ferry back, so feather the engine to hold your place. Piers also get narrower.']]}
];
for(const g of root.AIMadeGames)g.by??=g.club?'街坊機舖':'千門製作組';
if(typeof module!=='undefined')module.exports=root.AIMadeGames})(typeof window!=='undefined'?window:globalThis);
