window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 9,
  code: "L09",
  title: "第 9 課｜や行・ら行（やゆよ・らりるれろ）",
  subtitle: "字源「也由与・良利留礼呂」＋ 心情與讚美",
  badge: "やゆよ・らりるれろ",
  type: "kana",
  kanaFocus: ["や", "ゆ", "よ", "ら", "り", "る", "れ", "ろ"],
  coverImg: "assets/lessons/L09/scene1.jpg",
  stampTitle: "やら行讚美詩人",
  warmupIntro: "今天一次攻下「や行（3 字）」和「ら行（5 字）」！記得「ら行」不是英文捲舌 R，是舌尖輕輕彈一下上顎喔！還有「る vs ろ」「ね vs れ」「い vs り」三大雙胞胎今天一併看透！",
  // Track A: ONLY あ〜ら行 (43 kana!)
  decodableWords: [
    { jp: "やま", moras: ["や", "ま"], pitch: [0, 1], romaji: "yama", zhuyin: "ㄧㄚ ㄇㄚ", zh: "山", emoji: "⛰️", note: "や＋ま！富士山就是「ふじやま / ふじさん」。" },
    { jp: "ゆき", moras: ["ゆ", "き"], pitch: [0, 1], romaji: "yuki", zhuyin: "ㄧㄨ ㄎㄧ", zh: "雪", emoji: "❄️", note: "ゆ＋き！冬天飄落的雪花。" },
    { jp: "ふゆ", moras: ["ふ", "ゆ"], pitch: [0, 1], romaji: "fuyu", zhuyin: "ㄈㄨ ㄧㄨ", zh: "冬天", emoji: "⛄", note: "ふ＋ゆ！加上「なつ（夏）、あき（秋）」，快集滿四季啦！" },
    { jp: "よる", moras: ["よ", "る"], pitch: [1, 0], romaji: "yoru", zhuyin: "ㄧㄛ ㄌㄨ", zh: "夜晚", emoji: "🌃", note: "よ＋る！跟第 3 課的「あさ（早上）」成對記！" },
    { jp: "そら", moras: ["そ", "ら"], pitch: [1, 0], romaji: "sora", zhuyin: "ㄙㄛ ㄌㄚ", zh: "天空", emoji: "🌤️", note: "そ＋ら！吉卜力天空之城的藍天就是「あおい そら」！ " },
    { jp: "さくら", moras: ["さ", "く", "ら"], pitch: [0, 1, 1], romaji: "sakura", zhuyin: "ㄙㄚ ㄎㄨ ㄌㄚ", zh: "櫻花", emoji: "🌸", note: "さ＋く＋ら！春天最美的日本櫻花，現在 100% 認得！" },
    { jp: "くるま", moras: ["く", "る", "ま"], pitch: [0, 1, 1], romaji: "kuruma", zhuyin: "ㄎㄨ ㄌㄨ ㄇㄚ", zh: "汽車", emoji: "🚗", note: "く＋る＋ま！抱著紅寶石的「る」喔！" },
    { jp: "とり", moras: ["と", "り"], pitch: [0, 1], romaji: "tori", zhuyin: "ㄊㄛ ㄌㄧ", zh: "小鳥", emoji: "🐦", note: "と＋り！立刀旁的「り（利）」。" },
    { jp: "ほたる", moras: ["ほ", "た", "る"], pitch: [1, 0, 0], romaji: "hotaru", zhuyin: "ㄏㄛ ㄊㄚ ㄌㄨ", zh: "螢火蟲", emoji: "✨", note: "ほ＋た＋る！夏夜發光的小精靈！" },
    { jp: "きれい", moras: ["き", "れ", "い"], pitch: [1, 0, 0], romaji: "kirei", zhuyin: "ㄎㄧ ㄌㄝ ㄧ", zh: "漂亮／乾淨", emoji: "💐", note: "き＋れ＋い！尾巴往外踢的「れ（禮）」！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🪁 好厲害！",
      timeBadge: "☀️ 週六上午｜藍天白雲河濱草地",
      img: "assets/lessons/L09/scene1.jpg",
      particleType: "sun",
      narration: "河濱草地吹來涼爽微風！女兒拿著線軸奔跑，把彩色菱形風箏放得高高飛進藍天白雲裡，爸爸開心鼓掌，{CAT}抬頭看得目不轉睛！",
      question: "看到超厲害的表現，想大力稱讚「好厲害喔！」要喊哪一句？",
      correctIdx: 0,
      choices: [
        { jp: "すごい！", romaji: "sugoi!", label: "すごい！" },
        { jp: "かわいい！", romaji: "kawaii!", label: "かわいい！" },
        { jp: "たのしい！", romaji: "tanoshii!", label: "たのしい！" }
      ],
      wrongHint: "喵～稱讚「太棒了、好厲害！」是「すごい！」喔！",
      mainPhrase: {
        jp: "すごい！",
        moras: ["す", "ご", "い"],
        pitch: [0, 1, 0],
        romaji: "sugoi!",
        zh: "好厲害！／太棒了！",
        floatZh: "風箏飛好高，すごい！🪁"
      },
      tip: "💡 <b>親子鼓勵金句</b>：每次女兒順利認出一個難假名或畫完一頁描紅，爸媽就可以大力喊一聲 <b>「すごい！（好厲害！）」</b>，成就感瞬間爆表！",
      dialogue: [
        { speaker: "👨 爸爸", jp: "たこが そら たかく とんだ！すごい！", romaji: "Tako ga sora takaku tonda! Sugoi!", zh: "風箏飛到高空了！好厲害！" },
        { speaker: "👧 女兒", jp: "みてみて、あおい そら きれい！", romaji: "Mite mite, aoi sora kirei!", zh: "你看你看，藍色的天空好漂亮！" }
      ]
    },
    {
      id: 1,
      tabLabel: "🦋 好可愛！",
      timeBadge: "🌼 午後時光｜繡球花小花園",
      img: "assets/lessons/L09/scene2.jpg",
      particleType: "petal",
      narration: "一隻淡藍色小蝴蝶輕輕停在{CAT}粉嫩的鼻尖旁！{CAT}屏住呼吸鬥雞眼盯著小蝴蝶，媽媽和女兒在旁邊瞬間被萌翻！",
      question: "看到萌到融化的小動物或漂亮小物，脫口而出的讚美是？",
      correctIdx: 1,
      choices: [
        { jp: "すごい！", romaji: "sugoi!", label: "すごい！" },
        { jp: "かわいい！", romaji: "kawaii!", label: "かわいい！" },
        { jp: "たのしい！", romaji: "tanoshii!", label: "たのしい！" }
      ],
      wrongHint: "喵～全世界都知道的日文讚美「かわいい！（好可愛！）」！",
      mainPhrase: {
        jp: "かわいい！",
        moras: ["か", "わ", "い", "い"],
        pitch: [0, 1, 1, 0],
        romaji: "kawaii!",
        zh: "好可愛！（注意最後兩個 い 要唸足兩拍喔！）",
        floatZh: "蝴蝶停在鼻子上，かわいい 🦋"
      },
      tip: "💡 <b>長音小秘訣</b>：「かわいい」有兩個「い」，唸的時候要把「い・い」唸清楚，跟「こわい（可怕）」才不會搞混喔！",
      dialogue: [
        { speaker: "👧 女兒", jp: "わあ、{CAT_JP} かわいい！", romaji: "Wā, {CAT} kawaii!", zh: "哇，{CAT}好可愛！" },
        { speaker: "👩 媽媽", jp: "ちょうちょも きれい だね。", romaji: "Chōcho mo kirei da ne.", zh: "蝴蝶也好漂亮呢。" }
      ]
    },
    {
      id: 2,
      tabLabel: "🫧 好開心！",
      timeBadge: "🌳 週日下午｜大樹下草地野餐",
      img: "assets/lessons/L09/scene3.jpg",
      particleType: "sun",
      narration: "大橡樹下鋪開紅白格野餐墊，擺滿飯糰和草莓！女兒吹出閃亮亮的七彩泡泡，{CAT}開心地跳起來撲泡泡，全家笑得好開心！",
      question: "玩得超愉快、想表達「好好玩／好開心喔！」要說哪一句？（全部都是已學假名！）",
      correctIdx: 2,
      choices: [
        { jp: "すごい！", romaji: "sugoi!", label: "すごい！" },
        { jp: "かわいい！", romaji: "kawaii!", label: "かわいい！" },
        { jp: "たのしい！", romaji: "tanoshii!", label: "たのしい！" }
      ],
      wrongHint: "喵～看這四個字「た・の・し・い」——全都是你已經學過的假名，就是「好開心／好好玩」！",
      mainPhrase: {
        jp: "たのしい！",
        moras: ["た", "の", "し", "い"],
        pitch: [0, 1, 1, 0],
        romaji: "tanoshii!",
        zh: "好開心！／好好玩！（100% 純已學假名！）",
        floatZh: "全家一起野餐，たのしい 🫧"
      },
      tip: "🎉 <b>純平假名閱讀突破</b>：「たのしい（開心）」和「きれい（漂亮）」現在每個字你都認得，以後上完課就可以一起喊「きょうも たのしい！（今天也好開心！）」",
      dialogue: [
        { speaker: "👧 女兒", jp: "きょうの ピクニック、たのしい！", romaji: "Kyō no pikunikku, tanoshii!", zh: "今天的野餐好好玩喔！" },
        { speaker: "🐱 {CAT}", jp: "いっしょに あそぶの、たのしいにゃ！", romaji: "Issho ni asobu no, tanoshii nya!", zh: "大家一起玩好開心喵！" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "る",
      prompt: "紅寶石對決！聽發音選出正確假名：",
      audio: "る",
      options: [{ jp: "る", hint: "留 → ru（底下捲圈抱寶石）" }, { jp: "ろ", hint: "呂 → ro（底下空空無圈）" }],
      answer: 0,
      explain: "底下捲著一顆紅寶石（來自「留」）的是「る (ru)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "れ",
      prompt: "貓咪捲尾 vs 往外踢對決！聽發音選出正確假名：",
      audio: "れ",
      options: [{ jp: "ね", hint: "祢 → ne（尾巴內捲打結）" }, { jp: "れ", hint: "礼 → re（尾巴往外踢）" }],
      answer: 1,
      explain: "尾巴帥氣往外翹起來（來自「礼」）的是「れ (re)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "り",
      prompt: "左長 vs 右長對決！聽發音選出正確假名：",
      audio: "り",
      options: [{ jp: "い", hint: "以 → i（左長右短）" }, { jp: "り", hint: "利 → ri（左短右長像刂）" }],
      answer: 1,
      explain: "像「利」右邊立刀旁「刂」的是「り (ri)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "ら",
      prompt: "一橫 vs 一點對決！聽發音選出正確假名：",
      audio: "ら",
      options: [{ jp: "ち", hint: "知 → chi（頭上一橫）" }, { jp: "ら", hint: "良 → ra（頭上一短點）" }],
      answer: 1,
      explain: "頭頂是一短點、來自「良」的是「ら (ra)」！"
    },
    {
      type: "word_decode",
      targetKana: "ゆ",
      prompt: "純假名拼讀考驗！「さくら」和「きれい」合起來「きれいな さくら」是什麼？",
      display: "きれいな さくら",
      audio: "きれいな さくら",
      options: [{ label: "🌸 漂亮的櫻花" }, { label: "❄️ 冬天的白雪" }, { label: "🚗 紅色的汽車" }, { label: "⛰️ 高高的山" }],
      answer: 0,
      explain: "「きれい（漂亮）＋ な ＋ さくら（櫻花）＝ 漂亮的櫻花」！"
    },
    {
      type: "word_decode",
      targetKana: "よ",
      prompt: "純假名拼讀考驗！「よるの ほたる」是什麼夢幻景色？",
      display: "よるの ほたる",
      audio: "よるの ほたる",
      options: [{ label: "🐦 早上的小鳥" }, { label: "✨ 夜晚的螢火蟲" }, { label: "🌤️ 藍色的天空" }, { label: "⛄ 冬天的雪" }],
      answer: 1,
      explain: "「よる（夜晚）＋ の ＋ ほたる（螢火蟲）＝ 夜晚的螢火蟲」！"
    }
  ]
});
