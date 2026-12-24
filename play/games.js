// AIMade's own games. The home page and every game page read this list; order here is display order.
// Every text is [中文, English]. After editing, run `node tools/build-play.cjs` to refresh the pages and sitemap.
(root=>{root.AIMadeGames=[
  {slug:'tram',color:'#0f7a5c',title:['叮叮疊疊樂','Tram Stacker'],line:['看準就放，把電車一層一層疊上天。','Drop each deck and stack the tram into the sky.'],
    how:['點一下放下車廂。對得越準，車廂越完整；連續對準三次會變闊。','Tap to drop a deck. Land it straight to keep its width; three perfect drops in a row win some back.'],unit:['層','decks'],tag:['手速','Timing']},
  {slug:'fishball',color:'#c8321f',title:['魚蛋串串','Fishball Skewer'],line:['客人等著吃，按次序串好一串。','Hungry customers. Skewer the right snack in the right order.'],
    how:['看上方訂單。輪到的小吃來到竹籤前面，就點一下串起來。串錯或超時會少一顆心。','Check the order. Tap when the next snack lines up with the skewer. A wrong snack or a slow order costs a heart.'],unit:['串','skewers'],tag:['手速','Timing']},
  {slug:'drip',color:'#2c6fbb',title:['避開冷氣水','Mind the Drip'],line:['夏天走在街上，頭頂那一滴最難防。','Summer streets, leaky air conditioners. Stay dry.'],
    how:['左右拖動（或按左右鍵）閃避水滴。拿到凍檸茶加 5 分，雨傘可以擋一次。','Drag, or use the arrow keys, to dodge. Iced lemon tea is worth 5 points; an umbrella blocks one hit.'],unit:['分','points'],tag:['閃避','Dodge']},
  {slug:'neon',color:'#7a1fa2',title:['霓虹接線','Neon Rewire'],line:['轉一轉電線，讓整塊招牌重新亮起來。','Turn the wires until the whole sign lights up again.'],
    how:['點一下格子，電線會轉九十度。全部接通就過關，並會加時間。','Tap a tile to turn it. Connect every wire to clear the sign and earn more time.'],unit:['塊招牌','signs'],tag:['益智','Puzzle']},
  {slug:'colour',color:'#d9480f',title:['三秒記色','Colour Memory'],line:['看三秒，然後憑記憶把顏色調出來。','Look for three seconds, then mix it from memory.'],
    how:['記住出現的顏色，再用色板和色條調出來。一共五題，每題最高 100 分。','Remember the colour, then mix it with the pad and the hue bar. Five rounds, up to 100 points each.'],unit:['分（滿分 500）','out of 500'],tag:['眼力','Eye']},
  {slug:'doors',color:'#b3261e',title:['車門即將關上','Doors Closing'],line:['嘟嘟嘟——這班車，趕得上嗎？','Beep beep beep. Can you make this train?'],
    how:['車門開夠闊時點一下衝進去。越極限越高分，撞到門就完了。','Tap to dash in while the doors are wide enough. Tighter gaps score more. Hit the door and it is over.'],unit:['分','points'],tag:['膽量','Nerve']}
];if(typeof module!=='undefined')module.exports=root.AIMadeGames})(typeof window!=='undefined'?window:globalThis);
