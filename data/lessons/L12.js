window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 12,
  code: "L12",
  title: "第 12 課｜長音・促音・拗音（っ・ゃゅょ）",
  subtitle: "日文節奏魔法！小「っ」跳停拍、拉長音與縮合音",
  badge: "っ・ゃゅょ",
  type: "combo",
  kanaFocus: ["きゃ","きゅ","きょ","しゃ","しゅ","しょ","ちゃ","ちゅ","ちょ","にゃ","にゅ","にょ","ぎゃ","ぎゅ","ぎょ","じゃ","じゅ","じょ"],
  coverImg: "assets/lessons/L12/scene1.jpg",
  stampTitle: "節奏魔法大師",
  warmupIntro: "最後一塊發音拼圖！今天學會 3 個超有趣的節奏魔法：① 像小貓跳石頭停一拍的「促音 っ」、② 唸足兩拍的「長音」、③ 兩個字合體成一拍的「拗音 ゃゅょ」。學會這課，所有日文平假名讀音你都 100% 解鎖啦！",
  specialLab: {
    kind: "rhythm_lab",
    sections: [
      {
        title: "① 促音「っ」（小つ）＝ 憋氣跳停一拍！",
        rule: "看到縮小版的「っ」，先憋住氣停頓一整拍（像小貓跳石頭空中停一下），再爆出下一個音！有沒有「っ」意思完全不同喔：",
        pairs: [
          { a: { jp: "きて", romaji: "ki-te (2拍)", zh: "請過來" }, b: { jp: "きって", romaji: "ki-t-te (3拍)", zh: "郵票 📮" } },
          { a: { jp: "おと", romaji: "o-to (2拍)", zh: "聲音 🔊" }, b: { jp: "おっと", romaji: "o-t-to (3拍)", zh: "丈夫 👨" } },
          { a: { jp: "さか", romaji: "sa-ka (2拍)", zh: "坡道 ⛰️" }, b: { jp: "さっか", romaji: "sa-k-ka (3拍)", zh: "作家 ✍️" } }
        ]
      },
      {
        title: "② 長音 ＝ 把母音穩穩拉足兩拍！",
        rule: "日文長音非常講究拍子長短！千萬別把「奶奶（おばあさん）」喊成「阿姨（おばさん）」喔：",
        pairs: [
          { a: { jp: "おばさん", romaji: "o-ba-sa-n (4拍)", zh: "阿姨 👩" }, b: { jp: "おばあさん", romaji: "o-ba-a-sa-n (5拍)", zh: "奶奶 👵" } },
          { a: { jp: "おじさん", romaji: "o-ji-sa-n (4拍)", zh: "叔叔 👨" }, b: { jp: "おじいさん", romaji: "o-ji-i-sa-n (5拍)", zh: "爺爺 👴" } },
          { a: { jp: "ゆき", romaji: "yu-ki (2拍)", zh: "雪 ❄️" }, b: { jp: "ゆうき", romaji: "yu-u-ki (3拍)", zh: "勇氣 💪" } }
        ]
      },
      {
        title: "③ 拗音（小 ゃ・ゅ・ょ）＝ 兩字合體變一拍！",
        rule: "「い段音（き・し・ち・に・ひ・み・り等）」後面緊接縮小的「ゃ・ゅ・ょ」時，快速滑在一起只占一拍！",
        combos: [
          { a: "き", b: "ゃ", res: "きゃ", romaji: "kya" },
          { a: "し", b: "ゅ", res: "しゅ", romaji: "shu" },
          { a: "ち", b: "ょ", res: "ちょ", romaji: "cho" },
          { a: "に", b: "ゃ", res: "にゃ", romaji: "nya" },
          { a: "ぎ", b: "ゅ", res: "ぎゅ", romaji: "gyu" },
          { a: "じ", b: "ょ", res: "じょ", romaji: "jo" },
          { a: "り", b: "ょ", res: "りょ", romaji: "ryo" },
          { a: "ち", b: "ゃ", res: "ちゃ", romaji: "cha" }
        ]
      }
    ]
  },
  // Track A: ALL Hiragana unlocked!
  decodableWords: [
    { jp: "きって", moras: ["き","っ","て"], pitch: [0,1,1], romaji: "kitte", zhuyin: "ㄎㄧ (停) ㄊㄝ", zh: "郵票", emoji: "📮", note: "促音代表字！唸成「ki・(停)・te」三拍！" },
    { jp: "きっぷ", moras: ["き","っ","ぷ"], pitch: [0,1,1], romaji: "kippu", zhuyin: "ㄎㄧ (停) ㄆㄨ", zh: "車票、門票", emoji: "🎫", note: "促音＋半濁音！去日本買電車票就是「きっぷ」。" },
    { jp: "がっこう", moras: ["が","っ","こ","う"], pitch: [0,1,1,1], romaji: "gakkō", zhuyin: "ㄍㄚ (停) ㄎㄛ ㄨ", zh: "學校", emoji: "🏫", note: "促音「っ」＋長音「こう」一次練起來！" },
    { jp: "ぎゅうにゅう", moras: ["ぎゅ","う","にゅ","う"], pitch: [0,1,1,1], romaji: "gyūnyū", zhuyin: "ㄍㄧㄨ ㄨ ㄋㄧㄨ ㄨ", zh: "牛奶", emoji: "🥛", note: "超可愛的拗音＋長音組合！ぎゅ＋う＋にゅ＋う！" },
    { jp: "ねこちゃん", moras: ["ね","こ","ちゃ","ん"], pitch: [1,0,0,0], romaji: "neko-chan", zhuyin: "ㄋㄝ ㄎㄛ ㄑㄧㄚ ㄣ", zh: "小貓咪（親切愛稱）", emoji: "🐱", note: "ち＋ゃ＝ちゃ！加上「ちゃん」超級可愛！" },
    { jp: "おちゃ", moras: ["お","ちゃ"], pitch: [0,1], romaji: "ocha", zhuyin: "ㄛ ㄑㄧㄚ", zh: "茶", emoji: "🍵", note: "お＋ちゃ！和室喝的熱茶。" },
    { jp: "でんしゃ", moras: ["で","ん","しゃ"], pitch: [0,1,1], romaji: "densha", zhuyin: "ㄉㄝ ㄣ ㄒㄧㄚ", zh: "電車", emoji: "🚃", note: "し＋ゃ＝しゃ！去日本天天搭的「でんしゃ」。" },
    { jp: "きょう", moras: ["きょ","う"], pitch: [1,0], romaji: "kyō", zhuyin: "ㄎㄧㄛ ㄨ", zh: "今天", emoji: "📆", note: "き＋ょ＋う！加上「きのう（昨天）、あした（明天）」，昨天今天明天全集齊！" },
    { jp: "りょこう", moras: ["りょ","こ","う"], pitch: [0,1,1], romaji: "ryokō", zhuyin: "ㄌㄧㄛ ㄎㄛ ㄨ", zh: "旅行", emoji: "🧳", note: "り＋ょ＝りょ！全家去日本「りょこう（旅行）」！" },
    { jp: "じしょ", moras: ["じ","しょ"], pitch: [1,0], romaji: "jisho", zhuyin: "ㄐㄧ ㄒㄧㄛ", zh: "字典", emoji: "📕", note: "じ＋しょ！翻查單字的「じしょ」。" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🐾 跳石頭練促音",
      timeBadge: "☀️ 上午 10:15｜院子青苔踏腳石遊戲",
      img: "assets/lessons/L12/scene1.jpg",
      particleType: "sun",
      narration: "{CAT}在院子青苔踏腳石上玩跳格子！每遇到縮小的「っ」，{CAT}就在空中靈巧頓一下再落地，女兒坐在緣廊開心地跟著拍手數拍子！",
      question: "「きて（過來）」中間加上一個小「っ」變成「きって」，意思變成什麼？",
      correctIdx: 0,
      choices: [
        { jp: "きって（郵票）", romaji: "kitte", label: "📮 郵票" },
        { jp: "きっぷ（車票）", romaji: "kippu", label: "🎫 車票" },
        { jp: "ぎゅうにゅう（牛奶）", romaji: "gyūnyū", label: "🥛 牛奶" }
      ],
      wrongHint: "喵～「き・(停)・て ＝ きって」就是貼在明信片上的郵票喔！",
      mainPhrase: {
        jp: "きて vs きって",
        moras: ["き","て","・","き","っ","て"],
        pitch: [1,0,0,0,1,1],
        romaji: "kite vs kitte",
        zh: "過來（2 拍） vs 郵票（3 拍，小 っ 停一拍！）",
        floatZh: "跳停一拍！抓到促音節奏囉 🐾"
      },
      tip: "💡 <b>拍手練習法</b>：唸「きって」時拍 3 下手：「き（拍）→ っ（握拳靜音一拍）→ て（拍）」，大人小孩 10 秒就學會道地促音！",
      dialogue: [
        { speaker: "👧 女兒", jp: "き・(っ)・て！ほんとうに リズムが おもしろい！", romaji: "Ki-(t)-te!", zh: "き・(停)・て！節奏真的好好玩喔！" },
        { speaker: "🐱 {CAT}", jp: "ちいさい「っ」は ぴょん と やすむよ！", romaji: "Chiisai 'tsu' wa pyon to yasumu yo!", zh: "小小的「っ」就像跳起來停一拍喔！" }
      ]
    },
    {
      id: 1,
      tabLabel: "🥛 郵票與熱牛奶",
      timeBadge: "🌤️ 上午 11:00｜陽光窗邊點心桌",
      img: "assets/lessons/L12/scene2.jpg",
      particleType: "sun",
      narration: "窗邊木桌上放著貼好花朵郵票（きって）的明信片、冰涼香濃的牛奶（ぎゅうにゅう）與蜂蜜司康！{CAT}忍不住把兩隻小白爪搭上桌緣偷看！",
      question: "桌上的那杯香醇牛奶「ぎゅうにゅう」裡面藏了哪兩個拗音？",
      correctIdx: 1,
      choices: [
        { jp: "しゃ・しょ", romaji: "sha / sho", label: "しゃ・しょ" },
        { jp: "ぎゅ・にゅ", romaji: "gyu / nyu", label: "ぎゅ・にゅ" },
        { jp: "ちゃ・ちょ", romaji: "cha / cho", label: "ちゃ・ちょ" }
      ],
      wrongHint: "喵～看這四個拍子：「ぎゅ・う・にゅ・う」，是「ぎゅ」和「にゅ」喔！",
      mainPhrase: {
        jp: "きって と ぎゅうにゅう",
        moras: ["き","っ","て","と","ぎゅ","う","にゅ","う"],
        pitch: [0,1,1,0,0,1,1,1],
        romaji: "kitte to gyūnyū",
        zh: "郵票與牛奶（促音＋拗音＋長音大滿貫！）",
        floatZh: "牛奶好香，きって 與 ぎゅうにゅう 🥛"
      },
      tip: "🏆 <b>發音進階秘訣</b>：「ぎゅうにゅう」其實是「牛（ぎゅう）＋ 乳（にゅう）」，繁體中文人一看漢字馬上明白為什麼這麼唸！",
      dialogue: [
        { speaker: "👧 女兒", jp: "おばあさんに はがきを だそう！きって あったよ。", romaji: "Obāsan ni hagaki o dasō! Kitte atta yo.", zh: "寄明信片給奶奶吧！找到郵票了。" },
        { speaker: "🐱 {CAT}", jp: "ぎゅうにゅう、ぼくにも すこし ちょうだい！", romaji: "Gyūnyū, boku ni mo sukoshi chōdai!", zh: "牛奶也分我一點點嘛！" }
      ]
    },
    {
      id: 2,
      tabLabel: "👑 貓咪皇冠紙飛機",
      timeBadge: "🌤️ 下午 3:00｜歡樂的午後和室",
      img: "assets/lessons/L12/scene3.jpg",
      particleType: "petal",
      narration: "女兒用色紙做了一頂小小金色皇冠戴在{CAT}頭上，還畫了超多可愛的「ねこちゃん（小貓咪）」貼紙並摺起紙飛機，紙飛機從{CAT}頭頂帥氣滑過！",
      question: "把貓咪稱呼得更可愛親暱叫做「ねこちゃん」，裡面的「ちゃ」是由哪兩個字合體的？",
      correctIdx: 2,
      choices: [
        { jp: "き ＋ ゃ", romaji: "ki + ya", label: "き ＋ ゃ" },
        { jp: "し ＋ ゃ", romaji: "shi + ya", label: "し ＋ ゃ" },
        { jp: "ち ＋ ゃ", romaji: "chi + ya", label: "ち ＋ ゃ" }
      ],
      wrongHint: "喵～「ち (chi)」和縮小的「ゃ (ya)」快快滑在一起就是「ちゃ (cha)」！",
      mainPhrase: {
        jp: "ねこちゃん、にゃん！",
        moras: ["ね","こ","ちゃ","ん","にゃ","ん"],
        pitch: [1,0,0,0,1,0],
        romaji: "neko-chan, nyan!",
        zh: "小貓咪，喵！（ち+ゃ＝ちゃ、に+ゃ＝にゃ！）",
        floatZh: "戴上皇冠的小貓咪，にゃん 👑"
      },
      tip: "💡 <b>貓咪叫聲大揭密</b>：原來日文貓咪叫「にゃん（喵）」就是「に＋ゃ＋ん」，這也是為什麼「にゃん先生」念作 Nyan-sensei 喔！",
      dialogue: [
        { speaker: "👧 女兒", jp: "{CAT_JP}、おうかん が にあうね！", romaji: "{CAT}, ōkan ga niau ne!", zh: "{CAT}，皇冠好適合你喔！" },
        { speaker: "🐱 {CAT}", jp: "にゃん！つぎは いよいよ そつぎょう えほん だよ！", romaji: "Nyan! Tsugi wa iyoiyo sotsugyō ehon da yo!", zh: "喵！下一課終於要迎接全平假名畢業繪本囉！" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "きゃ",
      prompt: "聽標準拗音發音，選出正確組合：",
      audio: "きゃ",
      options: [{ jp: "きゃ", hint: "kya" }, { jp: "しゃ", hint: "sha" }, { jp: "ちゃ", hint: "cha" }, { jp: "にゃ", hint: "nya" }],
      answer: 0,
      explain: "「き ＋ ゃ ＝ きゃ (kya)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "にゃ",
      prompt: "聽聽看哪一個是貓咪老師「にゃん」開頭的拗音？",
      audio: "にゃ",
      options: [{ jp: "しゃ", hint: "sha" }, { jp: "ちゃ", hint: "cha" }, { jp: "にゃ", hint: "nya" }, { jp: "りょ", hint: "ryo" }],
      answer: 2,
      explain: "「に ＋ ゃ ＝ にゃ (nya)」！貓咪老師最愛的音！"
    },
    {
      type: "word_decode",
      targetKana: "ぎゅ",
      prompt: "拗音＋長音大挑戰！「ぎゅうにゅう」是什麼飲料？",
      display: "ぎゅうにゅう",
      audio: "ぎゅうにゅう",
      options: [{ label: "🍵 熱茶" }, { label: "🥛 牛奶" }, { label: "💧 白開水" }, { label: "🍊 橘子汁" }],
      answer: 1,
      explain: "「ぎゅ＋う＋にゅ＋う ＝ ぎゅうにゅう（牛乳／牛奶）」！"
    },
    {
      type: "word_decode",
      targetKana: "しゃ",
      prompt: "純平假名拼讀考驗！去日本旅遊常搭的「でんしゃ」是？",
      display: "でんしゃ",
      audio: "でんしゃ",
      options: [{ label: "🚃 電車" }, { label: "✈️ 飛機" }, { label: "🏫 學校" }, { label: "📕 字典" }],
      answer: 0,
      explain: "「で＋ん＋しゃ ＝ でんしゃ（電車）」！"
    },
    {
      type: "word_decode",
      targetKana: "きょ",
      prompt: "促音大考驗！「きって」和「きて」差一個小「っ」，「きって」是什麼意思？",
      display: "きって",
      audio: "きって",
      options: [{ label: "📮 郵票" }, { label: "👋 過來" }, { label: "🎫 車票" }, { label: "🏫 學校" }],
      answer: 0,
      explain: "有小「っ」停頓一拍的「きって」是郵票喔！"
    },
    {
      type: "word_decode",
      targetKana: "りょ",
      prompt: "純平假名拼讀考驗！「きょう、にほんへ りょこう」中的「りょこう」是什麼意思？",
      display: "りょこう",
      audio: "りょこう",
      options: [{ label: "🏫 上學" }, { label: "🧳 旅行" }, { label: "📆 昨天" }, { label: "🍵 喝茶" }],
      answer: 1,
      explain: "「りょ＋こ＋う ＝ りょこう（旅行）」！全家準備一起去日本旅行啦！"
    }
  ]
});
