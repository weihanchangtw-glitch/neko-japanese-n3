window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 11,
  code: "L11",
  title: "第 11 課｜濁音與半濁音（が・ざ・だ・ば・ぱ）",
  subtitle: "聲音變渾厚的魔法兩點「゛」與彈跳小圈「゜」",
  badge: "がざだばぱ",
  type: "dakuten",
  kanaFocus: ["が","ぎ","ぐ","げ","ご","ざ","じ","ず","ぜ","ぞ","だ","ぢ","づ","で","ど","ば","び","ぶ","べ","ぼ","ぱ","ぴ","ぷ","ぺ","ぽ"],
  coverImg: "assets/lessons/L11/scene1.jpg",
  stampTitle: "濁音魔法音樂家",
  warmupIntro: "完全不用背新字形！濁音與半濁音就是在你已經背熟的「か・さ・た・は」四行右上角加上兩點「゛（濁點）」或小圈「゜（半濁點）」。今天戴上小眼鏡，跟{CAT}一起玩「清音 vs 濁音」聲音實驗室！",
  specialLab: {
    kind: "dakuten_lab",
    groups: [
      {
        title: "か行 ＋ ゛ ＝ が行（k → g）",
        rule: "手指輕摸喉嚨：唸「か」時喉嚨不太震動，加上兩點唸「が」聲帶會明顯嗡嗡震動！",
        pairs: [["か","が"],["き","ぎ"],["く","ぐ"],["け","げ"],["こ","ご"]],
        wordContrast: { a: { jp: "かき", zh: "柿子 🍊" }, b: { jp: "かぎ", zh: "鑰匙 🔑" } }
      },
      {
        title: "さ行 ＋ ゛ ＝ ざ行（s → z / sh → j）",
        rule: "特別注意「し (shi) ＋ ゛ ＝ じ (ji)」，像英文 J 的聲音！",
        pairs: [["さ","ざ"],["し","じ"],["す","ず"],["せ","ぜ"],["そ","ぞ"]],
        wordContrast: { a: { jp: "さけ", zh: "鮭魚 🐟" }, b: { jp: "かぜ", zh: "風 🌬️" } }
      },
      {
        title: "た行 ＋ ゛ ＝ だ行（t → d）",
        rule: "注意「ぢ」唸同「じ (ji)」、「づ」唸同「ず (zu)」，日常最常用的是 だ・で・ど！",
        pairs: [["た","だ"],["ち","ぢ"],["つ","づ"],["て","で"],["と","ど"]],
        wordContrast: { a: { jp: "たこ", zh: "章魚 🐙" }, b: { jp: "まど", zh: "窗戶 🪟" } }
      },
      {
        title: "は行 ＋ ゛ ＝ ば行（h → b）",
        rule: "は行超厲害，可以變身兩次！加兩點「゛」變成渾厚的「ㄅ (b)」行！",
        pairs: [["は","ば"],["ひ","び"],["ふ","ぶ"],["へ","べ"],["ほ","ぼ"]],
        wordContrast: { a: { jp: "はな", zh: "花朵 🌸" }, b: { jp: "はなび", zh: "煙火 🎆" } }
      },
      {
        title: "は行 ＋ ゜ ＝ ぱ行（h → p 半濁音）",
        rule: "只有「は行」才能加可愛的圓圈「゜」，聲音像泡泡破掉一樣輕快彈跳「ㄆ (p)」！",
        pairs: [["は","ぱ"],["ひ","ぴ"],["ふ","ぷ"],["へ","ぺ"],["ほ","ぽ"]],
        wordContrast: { a: { jp: "はは", zh: "媽媽 👩" }, b: { jp: "ぱぱ", zh: "爸爸 👨" } }
      }
    ]
  },
  // Track A: ONLY 46 seion + 25 dakuten/handakuten (NO small っ/ゃ/ゅ/ょ yet!)
  decodableWords: [
    { jp: "かぞく", moras: ["か","ぞ","く"], pitch: [1,0,0], romaji: "kazoku", zhuyin: "ㄎㄚ ㄗㄛ ㄎㄨ", zh: "家族、全家人", emoji: "👨‍👩‍👧", note: "そ 加兩點變 ぞ！我們溫暖的「かぞく」。" },
    { jp: "ごはん", moras: ["ご","は","ん"], pitch: [1,0,0], romaji: "gohan", zhuyin: "ㄍㄛ ㄏㄚ ㄣ", zh: "白飯／餐點", emoji: "🍚", note: "こ 加兩點變 ご！あさごはん（早餐）、ばんごはん（晚餐）。" },
    { jp: "ぱんだ", moras: ["ぱ","ん","だ"], pitch: [1,0,0], romaji: "panda", zhuyin: "ㄆㄚ ㄣ ㄉㄚ", zh: "熊貓", emoji: "🐼", note: "半濁音「ぱ」＋濁音「だ」一次練到！" },
    { jp: "みず", moras: ["み","ず"], pitch: [0,1], romaji: "mizu", zhuyin: "ㄇㄧ ㄗㄨ", zh: "水", emoji: "💧", note: "す 加兩點變 ず！去日本餐廳要喝水就說「おみず」。" },
    { jp: "まど", moras: ["ま","ど"], pitch: [1,0], romaji: "mado", zhuyin: "ㄇㄚ ㄉㄛ", zh: "窗戶", emoji: "🪟", note: "と 加兩點變 ど！陽光透進來的「まど」。" },
    { jp: "かばん", moras: ["か","ば","ん"], pitch: [0,1,1], romaji: "kaban", zhuyin: "ㄎㄚ ㄅㄚ ㄣ", zh: "書包、包包", emoji: "🎒", note: "は 加兩點變 ば！上學背的「かばん」。" },
    { jp: "ぶどう", moras: ["ぶ","ど","う"], pitch: [0,1,1], romaji: "budō", zhuyin: "ㄅㄨ ㄉㄛ ㄨ", zh: "葡萄", emoji: "🍇", note: "ふ→ぶ、と→ど！香甜多汁的大葡萄！" },
    { jp: "はなび", moras: ["は","な","び"], pitch: [1,0,0], romaji: "hanabi", zhuyin: "ㄏㄚ ㄋㄚ ㄅㄧ", zh: "煙火（花火）", emoji: "🎆", note: "はな（花）＋ び（火）＝ 日本夏天的煙火！" },
    { jp: "こども", moras: ["こ","ど","も"], pitch: [0,1,1], romaji: "kodomo", zhuyin: "ㄎㄛ ㄉㄛ ㄇㄛ", zh: "小孩、小朋友", emoji: "👧", note: "と→ど！超常見的家庭單字。" },
    { jp: "えんぴつ", moras: ["え","ん","ぴ","つ"], pitch: [0,1,1,1], romaji: "enpitsu", zhuyin: "ㄝ ㄣ ㄆㄧ ㄘㄨ", zh: "鉛筆", emoji: "✏️", note: "ひ 加小圈變 ぴ！鉛筆盒裡的「えんぴつ」。" },
    { jp: "さんぽ", moras: ["さ","ん","ぽ"], pitch: [0,1,1], romaji: "sanpo", zhuyin: "ㄙㄚ ㄣ ㄆㄛ", zh: "散步", emoji: "🐾", note: "ほ 加小圈變 ぽ！龍貓主題曲《散步》就是「さんぽ」！" },
    { jp: "かぎ", moras: ["か","ぎ"], pitch: [0,1], romaji: "kagi", zhuyin: "ㄎㄚ ㄍㄧ", zh: "鑰匙", emoji: "🔑", note: "かき（柿子）加兩點馬上變成 かぎ（鑰匙）！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🥁 濁音音樂室",
      timeBadge: "☀️ 上午 10:00｜風鈴叮噹的緣廊音樂角",
      img: "assets/lessons/L11/scene1.jpg",
      particleType: "sun",
      narration: "{CAT}戴上復古小圓眼鏡，用小鼓槌輕敲和室裡的小太鼓！風鈴清脆的是「清音」，太鼓低沉震動的是「濁音（゛）」，輕快彈跳的是「半濁音（゜）」！",
      question: "把清音「かき（柿子）」的「き」加上兩點變成「かぎ」，意思會變成什麼？",
      correctIdx: 0,
      choices: [
        { jp: "かぎ（鑰匙）", romaji: "kagi", label: "🔑 鑰匙" },
        { jp: "かぞく（家族）", romaji: "kazoku", label: "👨‍👩‍👧 家族" },
        { jp: "はなび（煙火）", romaji: "hanabi", label: "🎆 煙火" }
      ],
      wrongHint: "喵～「き」長得就像鑰匙，加上兩點「ぎ」真的變成了「かぎ（鑰匙）」喔！",
      mainPhrase: {
        jp: "かき と かぎ",
        moras: ["か","き","と","か","ぎ"],
        pitch: [0,1,0,0,1],
        romaji: "kaki to kagi",
        zh: "柿子與鑰匙（只差兩點意思大不同！）",
        floatZh: "咚咚咚！感受濁音聲帶震動 🥁"
      },
      tip: "💡 <b>親子互動小遊戲</b>：把手輕放在喉嚨上，一起唸「か→が、さ→ざ、た→だ、は→ば」，感覺喉嚨嗡嗡震動，小孩一玩就秒懂清濁音！",
      dialogue: [
        { speaker: "🐱 {CAT}", jp: "か と が、のどが ふるえるかな？", romaji: "Ka to ga, nodo ga furueru kana?", zh: "唸「か」跟「が」，喉嚨有在震動嗎？" },
        { speaker: "👧 女兒", jp: "ほんとうだ！が・ざ・だ・ば、ぜんぶ ふるえる！", romaji: "Hontō da!", zh: "真的耶！が・ざ・だ・ば 全部都在震動！" }
      ]
    },
    {
      id: 1,
      tabLabel: "🍛 全家咖哩飯",
      timeBadge: "🍽️ 晚上 6:30｜暖黃吊燈下的咖哩晚餐",
      img: "assets/lessons/L11/scene2.jpg",
      particleType: "sun",
      narration: "土鍋裡滾著香氣濃郁的日式蔬菜咖哩，媽媽一勺一勺淋在熱呼呼的白飯上！全家圍坐在一起，{CAT}也坐在旁邊開心地搖尾巴。",
      question: "「かぞくで ごはん を たべる」全都是你現在學過的平假名，意思是什麼？",
      correctIdx: 1,
      choices: [
        { jp: "熊貓去公園散步", romaji: "panda sanpo", label: "🐼 熊貓去公園散步" },
        { jp: "全家人一起吃飯", romaji: "kazoku de gohan o taberu", label: "🍛 全家人一起吃飯" },
        { jp: "打開窗戶看煙火", romaji: "mado hanabi", label: "🎆 打開窗戶看煙火" }
      ],
      wrongHint: "喵～「かぞく（家族）」＋「ごはん（飯）」＋「たべる（吃）」喔！",
      mainPhrase: {
        jp: "かぞくで ごはん",
        moras: ["か","ぞ","く","で","ご","は","ん"],
        pitch: [1,0,0,0,1,0,0],
        romaji: "kazoku de gohan",
        zh: "全家人一起吃飯！（100% 純平假名讀懂！）",
        floatZh: "最幸福的家族晚餐時間 🍛"
      },
      tip: "🎉 <b>動詞也看懂啦</b>：原本的「へ」加上兩點變「べ」，所以「たべる（吃）」三個字你現在 100% 都認得！",
      dialogue: [
        { speaker: "👩 媽媽", jp: "かぞく みんなで ごはん、おいしいね！", romaji: "Kazoku minna de gohan, oishii ne!", zh: "全家人一起吃飯，真好吃呢！" },
        { speaker: "👧 女兒", jp: "おみずも おねがいします！", romaji: "Omizu mo onegaishimasu!", zh: "我也麻煩來一杯水！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🐼 動物園看熊貓",
      timeBadge: "🌿 週日下午｜綠意盎然的動物園竹林",
      img: "assets/lessons/L11/scene3.jpg",
      particleType: "petal",
      narration: "週末全家散步去動物園！柵欄那頭一隻圓滾滾的大熊貓正津津有味地啃著鮮綠竹子，{CAT}神氣地蹲在木柱上跟熊貓隔空打招呼。",
      question: "「ぱんだ」的「ぱ」右上角那個可愛的小圓圈「゜」叫什麼？",
      correctIdx: 2,
      choices: [
        { jp: "清音（沒有符號）", romaji: "seion", label: "清音" },
        { jp: "濁音（兩點 ゛）", romaji: "dakuten", label: "濁音（兩點 ゛）" },
        { jp: "半濁音（小圓圈 ゜，只有 は行有！）", romaji: "handakuten", label: "半濁音（小圓圈 ゜）" }
      ],
      wrongHint: "喵～像小泡泡一樣的圓圈「゜」叫做「半濁音」，而且只有「はひふへほ」才能戴小泡泡變成「ぱぴぷぺぽ」喔！",
      mainPhrase: {
        jp: "ぱんだ と さんぽ",
        moras: ["ぱ","ん","だ","と","さ","ん","ぽ"],
        pitch: [1,0,0,0,0,1,1],
        romaji: "panda to sanpo",
        zh: "和熊貓一起散步！（兩個半濁音 ぱ・ぽ！）",
        floatZh: "大熊貓啃竹子好可愛 🐼"
      },
      tip: "💡 <b>半濁音記憶口訣</b>：「は行戴小圓圈，聲音噗噗彈起來！」——ぱんだ（熊貓）、さんぽ（散步）、えんぴつ（鉛筆）全都有可愛小圓圈！",
      dialogue: [
        { speaker: "👧 女兒", jp: "みて！ぱんだが たけを たべているよ！", romaji: "Mite! Panda ga take o tabete iru yo!", zh: "你看！熊貓正在吃竹子喔！" },
        { speaker: "🐱 {CAT}", jp: "ぱ・ぴ・ぷ・ぺ・ぽ、かわいい おと だね。", romaji: "Pa pi pu pe po, kawaii oto da ne.", zh: "ぱぴぷぺぽ，聽起來好可愛的聲音呢。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "が",
      prompt: "清音 vs 濁音聽音考驗！聽發音選出正確的字：",
      audio: "が",
      options: [{ jp: "か", hint: "ka（清音）" }, { jp: "が", hint: "ga（濁音 ゛）" }],
      answer: 1,
      explain: "聲音渾厚、聲帶震動的是「が (ga)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "ぱ",
      prompt: "濁音 vs 半濁音對決！聽發音選出「ぱ (pa)」：",
      audio: "ぱ",
      options: [{ jp: "は", hint: "ha" }, { jp: "ば", hint: "ba（兩點 ゛）" }, { jp: "ぱ", hint: "pa（小圈 ゜）" }],
      answer: 2,
      explain: "戴小圓圈「゜」、像泡泡彈出來的是「ぱ (pa)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "じ",
      prompt: "聽發音選出正確的濁音假名：",
      audio: "じ",
      options: [{ jp: "し", hint: "shi" }, { jp: "じ", hint: "ji" }, { jp: "ず", hint: "zu" }, { jp: "ぜ", hint: "ze" }],
      answer: 1,
      explain: "「し」加上兩點變成「じ (ji)」！"
    },
    {
      type: "word_decode",
      targetKana: "ぞ",
      prompt: "純平假名拼讀考驗！「かぞく」是什麼意思？",
      display: "かぞく",
      audio: "かぞく",
      options: [{ label: "👨‍👩‍👧 家族、全家人" }, { label: "🍚 白飯" }, { label: "🔑 鑰匙" }, { label: "🎒 書包" }],
      answer: 0,
      explain: "「か＋ぞ＋く ＝ かぞく（家族）」！"
    },
    {
      type: "word_decode",
      targetKana: "び",
      prompt: "純平假名拼讀考驗！「はなび」是夏天晚上最美的什麼？",
      display: "はなび",
      audio: "はなび",
      options: [{ label: "🍇 葡萄" }, { label: "🎆 煙火（花火）" }, { label: "✏️ 鉛筆" }, { label: "🐼 熊貓" }],
      answer: 1,
      explain: "「はな（花）＋ び（火）＝ はなび（煙火）」！"
    },
    {
      type: "word_decode",
      targetKana: "ぽ",
      prompt: "純平假名拼讀考驗！「さんぽ」是什麼活動？",
      display: "さんぽ",
      audio: "さんぽ",
      options: [{ label: "🐾 散步" }, { label: "💧 喝水" }, { label: "🪟 開窗戶" }, { label: "🎒 背書包" }],
      answer: 0,
      explain: "「さ＋ん＋ぽ ＝ さんぽ（散步）」！答對了！"
    }
  ]
});
