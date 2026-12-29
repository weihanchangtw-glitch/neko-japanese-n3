window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 2,
  code: "L02",
  title: "第 2 課｜か行（かきくけこ）",
  subtitle: "漢字字源秒記「加幾久計己」＋ 早晚道安禮貌",
  badge: "かきくけこ",
  type: "kana",
  kanaFocus: ["か", "き", "く", "け", "こ"],
  coverImg: "assets/lessons/L02/scene1.jpg",
  stampTitle: "か行禮貌小尖兵",
  warmupIntro: "太棒了！突破第 1 課之後，今天先花 1 分鐘抽考あ行（特別加強易錯字），接著認識「か行」5 個字，一學會就能拼出「池塘、車站、柿子、聲音」超過 10 個真單字！",
  // Track A: 100% strictly decodable using ONLY あいうえお + かきくけこ
  decodableWords: [
    { jp: "いけ", moras: ["い", "け"], pitch: [0, 1], romaji: "ike", zhuyin: "ㄧ ㄎㄝ", zh: "池塘", emoji: "🪷", note: "い＋け！院子裡養錦鯉的小池塘。" },
    { jp: "かお", moras: ["か", "お"], pitch: [0, 1], romaji: "kao", zhuyin: "ㄎㄚ ㄛ", zh: "臉、臉龐", emoji: "😊", note: "か＋お！貓咪洗臉就是洗「かお」。" },
    { jp: "あか", moras: ["あ", "か"], pitch: [1, 0], romaji: "aka", zhuyin: "ㄚ ㄎㄚ", zh: "紅色", emoji: "🔴", note: "第 1 課學了「あお（藍）」，今天又學會「あか（紅）」！" },
    { jp: "えき", moras: ["え", "き"], pitch: [1, 0], romaji: "eki", zhuyin: "ㄝ ㄎㄧ", zh: "車站", emoji: "🚉", note: "え＋き！去日本搭新幹線一定會看到的超常用字！" },
    { jp: "かき", moras: ["か", "き"], pitch: [0, 1], romaji: "kaki", zhuyin: "ㄎㄚ ㄎㄧ", zh: "柿子", emoji: "🍊", note: "か＋き！秋天的甜美柿子。" },
    { jp: "こえ", moras: ["こ", "え"], pitch: [1, 0], romaji: "koe", zhuyin: "ㄎㄛ ㄝ", zh: "聲音（人聲／叫聲）", emoji: "🗣️", note: "こ＋え！大聲朗讀出你的「こえ」吧！" },
    { jp: "あき", moras: ["あ", "き"], pitch: [1, 0], romaji: "aki", zhuyin: "ㄚ ㄎㄧ", zh: "秋天", emoji: "🍁", note: "あ＋き！楓葉紅通通的秋天。" },
    { jp: "いく", moras: ["い", "く"], pitch: [0, 1], romaji: "iku", zhuyin: "ㄧ ㄎㄨ", zh: "去（出發）", emoji: "🚶", note: "い＋く！你的第一個日文動詞！" },
    { jp: "きく", moras: ["き", "く"], pitch: [0, 1], romaji: "kiku", zhuyin: "ㄎㄧ ㄎㄨ", zh: "聽／菊花", emoji: "👂", note: "き＋く！仔細聽貓咪老師發音就是「きく」。" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🎒 校門敬禮",
      timeBadge: "☀️ 早上 8:00｜開滿牽牛花的小學校門口",
      img: "assets/lessons/L02/scene1.jpg",
      particleType: "sun",
      narration: "清晨陽光穿過大樟樹灑在校門口，女兒背著書包遇到親切的老師，{CAT}也在紅磚柱上挺直腰桿敬禮！對長輩和老師，要比在家裡更有禮貌喔。",
      question: "在校門口遇到老師，最有禮貌的早安要怎麼說？",
      correctIdx: 0,
      choices: [
        { jp: "おはようございます", romaji: "ohayō gozaimasu", label: "おはようございます" },
        { jp: "こんばんは", romaji: "konbanwa", label: "こんばんは" },
        { jp: "おやすみ", romaji: "oyasumi", label: "おやすみ" }
      ],
      wrongHint: "喵～現在是早上去上學的時間喔！把「おはよう」加上禮貌尾巴「ございます」！",
      mainPhrase: {
        jp: "おはようございます",
        moras: ["お", "は", "よ", "う", "ご", "ざ", "い", "ま", "す"],
        pitch: [0, 1, 1, 1, 1, 1, 1, 0, 0],
        romaji: "ohayō gozaimasu",
        zh: "早安！（對老師、長輩的禮貌說法）",
        floatZh: "老師早安！精神滿滿上學去 🎒"
      },
      tip: "💡 <b>小小禮貌魔法</b>：在「おはよう」後面加上「ございます」，就從家常版瞬間升級成超有氣質的敬語早安！",
      dialogue: [
        { speaker: "👧 女兒", jp: "せんせい、おはようございます！", romaji: "Sensei, ohayō gozaimasu!", zh: "老師，早安！" },
        { speaker: "👩‍🏫 老師", jp: "おはようございます！きょうも げんきだね。", romaji: "Ohayō gozaimasu! Kyō mo genki da ne.", zh: "早安！今天也好有精神呢。" },
        { speaker: "🐱 {CAT}", jp: "いってらっしゃい！きをつけてね。", romaji: "Itterasshai! Ki o tsukete ne.", zh: "路上小心喔！" }
      ]
    },
    {
      id: 1,
      tabLabel: "🌆 黃昏遇見",
      timeBadge: "🌆 傍晚 6:30｜點起暖燈的小巷子",
      img: "assets/lessons/L02/scene2.jpg",
      particleType: "firefly",
      narration: "天空染上溫柔的晚霞和星星，木屋門口的玄關暖燈一盞盞亮了起來。全家散步回家時，遠遠看到{CAT}和鄰居在門口打招呼。",
      question: "天黑亮起路燈的晚上遇見人，要說哪一句問候語呢？",
      correctIdx: 1,
      choices: [
        { jp: "おはようございます", romaji: "ohayō gozaimasu", label: "おはようございます" },
        { jp: "こんばんは", romaji: "konbanwa", label: "こんばんは" },
        { jp: "おやすみ", romaji: "oyasumi", label: "おやすみ" }
      ],
      wrongHint: "喵～星星都出來囉！晚上見面要說「こ」開頭的「こんばんは」！",
      mainPhrase: {
        jp: "こんばんは",
        moras: ["こ", "ん", "ば", "ん", "は"],
        pitch: [0, 1, 1, 1, 1],
        romaji: "konbanwa",
        zh: "晚安！（晚上見面時的打招呼）",
        floatZh: "晚上好！星星出來囉 ✨"
      },
      tip: "💡 <b>別搞混喔</b>：中文的晚安有兩種意思，日文分得很清楚：晚上見面打招呼用 <b>「こんばんは」</b>（最後的「は」一樣唸 wa），睡覺前才說「おやすみ」！",
      dialogue: [
        { speaker: "👨‍👩‍👧 全家", jp: "{CAT_JP}、こんばんは！", romaji: "Konbanwa!", zh: "{CAT}，晚上好！" },
        { speaker: "🐱 {CAT}", jp: "こんばんは！ほしが きれいだよ。", romaji: "Konbanwa! Hoshi ga kirei da yo.", zh: "晚上好！今天的星星好漂亮喔。" }
      ]
    },
    {
      id: 2,
      tabLabel: "🌙 睡前道晚安",
      timeBadge: "🌙 晚上 9:30｜月光灑落的榻榻米臥室",
      img: "assets/lessons/L02/scene3.jpg",
      particleType: "firefly",
      narration: "窗外彎彎月亮掛在夜空，和紙夜燈散發柔和暖光。女兒蓋好溫暖的小花棉被，{CAT}也在旁邊的藍色坐墊上滿足地捲成毛球。",
      question: "關燈準備進入夢鄉前，要對爸媽和{CAT}溫柔說哪一句呢？",
      correctIdx: 2,
      choices: [
        { jp: "おはようございます", romaji: "ohayō gozaimasu", label: "おはようございます" },
        { jp: "こんばんは", romaji: "konbanwa", label: "こんばんは" },
        { jp: "おやすみ", romaji: "oyasumi", label: "おやすみ" }
      ],
      wrongHint: "喵～要蓋被被睡覺囉！睡前說的是「おやすみ」！",
      mainPhrase: {
        jp: "おやすみ",
        moras: ["お", "や", "す", "み"],
        pitch: [0, 1, 1, 1],
        romaji: "oyasumi",
        zh: "晚安！（睡前祝好夢）",
        floatZh: "晚安，祝你有個甜甜的夢 🌙"
      },
      tip: "💡 <b>親子睡前儀式</b>：今天晚上睡前，全家真的互相說一聲 <b>「おやすみ！」</b>（對長輩說「おやすみなさい」），隔天馬上記得超牢！",
      dialogue: [
        { speaker: "👧 女兒", jp: "パパ、ママ、おやすみ！", romaji: "Papa, Mama, oyasumi!", zh: "爸爸、媽媽，晚安！" },
        { speaker: "👨‍👩 爸媽", jp: "おやすみ。いい ゆめを みてね。", romaji: "Oyasumi. Ii yume o mite ne.", zh: "晚安，要做個好夢喔。" },
        { speaker: "🐱 {CAT}", jp: "おやすみなさい……zzz", romaji: "Oyasuminasai... zzz", zh: "晚安囉……呼嚕呼嚕。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "か",
      prompt: "聽標準發音，選出對應的假名！",
      audio: "か",
      options: [{ jp: "か", hint: "加 → ka" }, { jp: "き", hint: "幾 → ki" }, { jp: "け", hint: "計 → ke" }, { jp: "こ", hint: "己 → ko" }],
      answer: 0,
      explain: "左邊是「力」、右邊一點，來自「加」的「か (ka)」！"
    },
    {
      type: "kana_to_sound",
      targetKana: "け",
      prompt: "「け」是由哪個漢字草書演變而來？",
      display: "け",
      audio: "け",
      options: [{ label: "計 → ke（左言右十）" }, { label: "久 → ku（一筆折角）" }, { label: "己 → ko（上下兩弧）" }, { label: "以 → i（左右兩筆）" }],
      answer: 0,
      explain: "左豎像言字旁、右邊就是「十」，來自「計」的「け (ke)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "こ",
      prompt: "直排 vs 橫排對決！聽發音選出正確假名：",
      audio: "こ",
      options: [{ jp: "い", hint: "以 → i（左右直排）" }, { jp: "こ", hint: "己 → ko（上下橫排）" }],
      answer: 1,
      explain: "上下兩條橫游小錦鯉的是「こ (ko)」！"
    },
    {
      type: "word_decode",
      targetKana: "き",
      prompt: "純假名拼讀考驗！去日本常看到的「えき」是什麼地方？",
      display: "えき",
      audio: "えき",
      options: [{ label: "🚉 車站" }, { label: "🪷 池塘" }, { label: "🍊 柿子" }, { label: "🔴 紅色" }],
      answer: 0,
      explain: "「え (e) ＋ き (ki) ＝ えき（車站）」！"
    },
    {
      type: "word_decode",
      targetKana: "く",
      prompt: "純假名拼讀考驗！「あか」和「こえ」分別是什麼意思？選出「あか」的意思：",
      display: "あか",
      audio: "あか",
      options: [{ label: "💙 藍色" }, { label: "🔴 紅色" }, { label: "🍁 秋天" }, { label: "🚶 去" }],
      answer: 1,
      explain: "「あ (a) ＋ か (ka) ＝ あか（紅色）」！你現在紅藍都會讀囉！"
    }
  ]
});
