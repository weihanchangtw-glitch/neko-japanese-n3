window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 4,
  code: "L04",
  title: "第 4 課｜た行（たちつてと）",
  subtitle: "字源「太知川天止」＋ 出門與回家溫暖儀式",
  badge: "たちつてと",
  type: "kana",
  kanaFocus: ["た", "ち", "つ", "て", "と"],
  coverImg: "assets/lessons/L04/scene1.jpg",
  stampTitle: "た行出發探險家",
  warmupIntro: "已經累積 15 個假名囉！今天加入「た行（太知川天止）」後，你會發現連「手、鞋子、時鐘、月亮、明天、唱歌」通通不用看拼音就能直接唸出來！",
  // Track A: ONLY あ〜た行 (20 kana)
  decodableWords: [
    { jp: "て", moras: ["て"], pitch: [1], romaji: "te", zhuyin: "ㄊㄝ", zh: "手", emoji: "✋", note: "一個字就是單字！像伸出彎彎的手掌。" },
    { jp: "うた", moras: ["う", "た"], pitch: [0, 1], romaji: "uta", zhuyin: "ㄨ ㄊㄚ", zh: "歌、歌曲", emoji: "🎵", note: "う＋た！哼一首開心的「うた」。" },
    { jp: "くつ", moras: ["く", "つ"], pitch: [0, 1], romaji: "kutsu", zhuyin: "ㄎㄨ ㄘㄨ", zh: "鞋子", emoji: "👟", note: "く＋つ！出門玄關穿好「くつ」！注意 つ 是 tsu 不是 tu。" },
    { jp: "とけい", moras: ["と", "け", "い"], pitch: [0, 1, 1], romaji: "tokei", zhuyin: "ㄊㄛ ㄎㄝ ㄧ", zh: "時鐘、手錶", emoji: "⏰", note: "と＋け＋い！三個字全認得，家裡時鐘就貼這張！" },
    { jp: "あした", moras: ["あ", "し", "た"], pitch: [0, 1, 1], romaji: "ashita", zhuyin: "ㄚ ㄒㄧ ㄊㄚ", zh: "明天", emoji: "🌤️", note: "あ＋し＋た！超級常用的時間詞！" },
    { jp: "つき", moras: ["つ", "き"], pitch: [0, 1], romaji: "tsuki", zhuyin: "ㄘㄨ ㄎㄧ", zh: "月亮", emoji: "🌙", note: "つ＋き！夜空彎彎的月亮。" },
    { jp: "たこ", moras: ["た", "こ"], pitch: [1, 0], romaji: "tako", zhuyin: "ㄊㄚ ㄎㄛ", zh: "章魚／風箏", emoji: "🐙", note: "た＋こ！章魚燒的章魚和放風箏的風箏都唸 たこ！" },
    { jp: "そと", moras: ["そ", "と"], pitch: [1, 0], romaji: "soto", zhuyin: "ㄙㄛ ㄊㄛ", zh: "外面", emoji: "🌳", note: "そ＋と！出門到「そと（外面）」玩吧！" },
    { jp: "ちかい", moras: ["ち", "か", "い"], pitch: [0, 1, 0], romaji: "chikai", zhuyin: "ㄑㄧ ㄎㄚ ㄧ", zh: "近的（距離近）", emoji: "📍", note: "ち＋か＋い！車站離家很近。" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "👟 我出門囉",
      timeBadge: "☀️ 早上 7:50｜陽光灑落的木頭玄關",
      img: "assets/lessons/L04/scene1.jpg",
      particleType: "sun",
      narration: "女兒在玄關坐著綁好球鞋鞋帶、背上紅色書包準備去上學。{CAT}端坐在木階梯上，認認真真陪著她準備出門。",
      question: "穿好鞋子要出門上學或上班時，要回頭向家人說哪一句呢？",
      correctIdx: 0,
      choices: [
        { jp: "いってきます", romaji: "ittekimasu", label: "いってきます" },
        { jp: "いってらっしゃい", romaji: "itterasshai", label: "いってらっしゃい" },
        { jp: "ただいま", romaji: "tadaima", label: "ただいま" }
      ],
      wrongHint: "喵～「我去去就回來囉！」是「いってきます」喔！",
      mainPhrase: {
        jp: "いってきます",
        moras: ["い", "っ", "て", "き", "ま", "す"],
        pitch: [0, 1, 1, 1, 1, 0],
        romaji: "ittekimasu",
        zh: "我出門囉！（原意：我去去就回來！）",
        floatZh: "我出門囉，去去就回來 👟"
      },
      tip: "💡 <b>小「っ」偷跑預告</b>：裡面的小「っ」會讓聲音像跳格子一樣停頓半拍（it-te），第 12 課我們還會專門玩它的節奏遊戲！",
      dialogue: [
        { speaker: "👧 女兒", jp: "ママ、{CAT_JP}、いってきます！", romaji: "Mama, ittekimasu!", zh: "媽媽、{CAT}，我出門囉！" },
        { speaker: "🐱 {CAT}", jp: "いってらっしゃい！がんばってね。", romaji: "Itterasshai! Ganbatte ne.", zh: "路上小心！加油喔！" }
      ]
    },
    {
      id: 1,
      tabLabel: "👋 路上小心",
      timeBadge: "☀️ 早上 7:52｜花開滿徑的玄關大門",
      img: "assets/lessons/L04/scene2.jpg",
      particleType: "petal",
      narration: "拉開木格拉門，院子裡波斯菊與萬壽菊在朝陽下閃閃發光。媽媽和舉起小白爪的{CAT}站在門口，微笑目送爸爸牽著女兒出門。",
      question: "留在家裡目送出門的家人時，要笑著回應哪一句呢？",
      correctIdx: 1,
      choices: [
        { jp: "いってきます", romaji: "ittekimasu", label: "いってきます" },
        { jp: "いってらっしゃい", romaji: "itterasshai", label: "いってらっしゃい" },
        { jp: "おかえり", romaji: "okaeri", label: "おかえり" }
      ],
      wrongHint: "喵～送別人出門時說的是「いってらっしゃい（慢走／早點回來喔）」！",
      mainPhrase: {
        jp: "いってらっしゃい",
        moras: ["い", "っ", "て", "ら", "っ", "しゃ", "い"],
        pitch: [0, 1, 1, 1, 1, 1, 0],
        romaji: "itterasshai",
        zh: "路上小心！（慢走，平安回來喔！）",
        floatZh: "一路順風，平安回來喔 👋"
      },
      tip: "💡 <b>絕配呼應</b>：出門的人喊「いってきます」，在家的人回「いってらっしゃい」，明天早上出門全家馬上用起來！",
      dialogue: [
        { speaker: "👩 媽媽", jp: "いってらっしゃい！くつ わすれないでね。", romaji: "Itterasshai!", zh: "路上小心喔！" },
        { speaker: "👨 爸爸", jp: "いってきます！また ゆうがたね。", romaji: "Ittekimasu! Mata yūgata ne.", zh: "我出門囉！傍晚見！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🏠 我回來了",
      timeBadge: "🌇 下午 4:30｜金色夕陽走廊",
      img: "assets/lessons/L04/scene3.jpg",
      particleType: "sun",
      narration: "放學囉！夕陽把木頭地板照得金燦燦的，玄關門一滑開，{CAT}立刻翹起毛茸茸大尾巴，噠噠噠跑過來迎接回家的女兒！",
      question: "回到家拉開大門，最先喊的一句話＆家人的回應是哪一組？",
      correctIdx: 2,
      choices: [
        { jp: "いってきます", romaji: "ittekimasu", label: "いってきます" },
        { jp: "いってらっしゃい", romaji: "itterasshai", label: "いってらっしゃい" },
        { jp: "ただいま・おかえり", romaji: "tadaima / okaeri", label: "ただいま・おかえり" }
      ],
      wrongHint: "喵～回家時喊「ただいま（我回來了）」，家人笑著回「おかえり（歡迎回來）」！",
      mainPhrase: {
        jp: "ただいま・おかえり",
        moras: ["た", "だ", "い", "ま", "・", "お", "か", "え", "り"],
        pitch: [0, 1, 1, 0, 0, 0, 1, 1, 1],
        romaji: "tadaima / okaeri",
        zh: "我回來了！／歡迎回來！",
        floatZh: "我回來囉！歡迎回家 🏠"
      },
      tip: "💡 <b>溫暖的日常</b>：哪怕只是倒完垃圾或買完牛奶回家，喊一聲「ただいま！」，讓家裡充滿「おかえり！」的暖意吧。",
      dialogue: [
        { speaker: "👧 女兒", jp: "ただいまー！", romaji: "Tadaimā!", zh: "我回來囉！" },
        { speaker: "👩 媽媽", jp: "おかえり！てを あらってね。", romaji: "Okaeri! Te o aratte ne.", zh: "歡迎回來！記得洗手喔。" },
        { speaker: "🐱 {CAT}", jp: "おかえり！ずっと まってたよ。", romaji: "Okaeri! Zutto matteta yo.", zh: "歡迎回來！我等你好久囉。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "ち",
      prompt: "左右反方向對決！聽發音選出正確假名：",
      audio: "ち",
      options: [{ jp: "さ", hint: "左 → sa（朝左笑）" }, { jp: "ち", hint: "知 → chi（像數字 5）" }],
      answer: 1,
      explain: "長得像數字「5」、唸「七 (chi)」的是「ち」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "つ",
      prompt: "有沒有頭頂小點對決！聽聽看這是哪一個假名？",
      audio: "つ",
      options: [{ jp: "う", hint: "宇 → u（頭上有一點）" }, { jp: "つ", hint: "川 → tsu（大海浪無點）" }],
      answer: 1,
      explain: "來自「川」、像捲起大海浪的是「つ (tsu)」！"
    },
    {
      type: "kana_to_sound",
      targetKana: "た",
      prompt: "「た」來自哪個漢字、怎麼發音？",
      display: "た",
      audio: "た",
      options: [{ label: "太 → ta（ㄊㄚ）" }, { label: "天 → te（ㄊㄝ）" }, { label: "止 → to（ㄊㄛ）" }, { label: "川 → tsu（ㄘㄨ）" }],
      answer: 0,
      explain: "左「十」右「こ」，來自「太」字的「た (ta)」！"
    },
    {
      type: "word_decode",
      targetKana: "と",
      prompt: "純假名拼讀考驗！「とけい」是家裡哪一樣東西？",
      display: "とけい",
      audio: "とけい",
      options: [{ label: "👟 鞋子" }, { label: "⏰ 時鐘、手錶" }, { label: "🌙 月亮" }, { label: "🎵 歌曲" }],
      answer: 1,
      explain: "「と (to) ＋ け (ke) ＋ い (i) ＝ とけい（時鐘）」！"
    },
    {
      type: "word_decode",
      targetKana: "て",
      prompt: "純假名拼讀考驗！「あした」是什麼意思？",
      display: "あした",
      audio: "あした",
      options: [{ label: "🌅 早上" }, { label: "🌳 外面" }, { label: "🌤️ 明天" }, { label: "✋ 手" }],
      answer: 2,
      explain: "「あ＋し＋た ＝ あした（明天）」！你已經連續讀懂 3 音節單字囉！"
    }
  ]
});
