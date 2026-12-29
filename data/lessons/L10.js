window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 10,
  code: "L10",
  title: "第 10 課｜わ行・ん（わ・を・ん）",
  subtitle: "46 清音大集結！字源「和遠无」＋ 告別與約定",
  badge: "わ・を・ん",
  type: "kana",
  kanaFocus: ["わ", "を", "ん"],
  coverImg: "assets/lessons/L10/scene1.jpg",
  stampTitle: "46清音大圓滿",
  warmupIntro: "歷史性的一刻！今天學完最後 3 個字「わ・を・ん」，平假名 46 個清音就全部集滿啦！而且有了助詞「を」和鼻音「ん」，你現在就能自己讀出「台灣（たいわん）」、「日本（にほん）」和完整日文句子囉！",
  // Track A: ALL 46 seion unlocked! Real words + full seion sentences!
  decodableWords: [
    { jp: "たいわん", moras: ["た","い","わ","ん"], pitch: [0,1,1,0], romaji: "taiwan", zhuyin: "ㄊㄚ ㄧ ㄨㄚ ㄣ", zh: "台灣！", emoji: "🇹🇼", note: "た＋い＋わ＋ん！我們的家鄉「台灣」，4 個清音全讀得懂！" },
    { jp: "にほん", moras: ["に","ほ","ん"], pitch: [0,1,0], romaji: "nihon", zhuyin: "ㄋㄧ ㄏㄛ ㄣ", zh: "日本！", emoji: "🇯🇵", note: "に＋ほ＋ん！最愛去旅行的日本！" },
    { jp: "ほん", moras: ["ほ","ん"], pitch: [1,0], romaji: "hon", zhuyin: "ㄏㄛ ㄣ", zh: "書本", emoji: "📚", note: "ほ＋ん！記得給「ん」一整拍的時間喔。" },
    { jp: "みかん", moras: ["み","か","ん"], pitch: [1,0,0], romaji: "mikan", zhuyin: "ㄇㄧ ㄎㄚ ㄣ", zh: "橘子", emoji: "🍊", note: "み＋か＋ん！冬天坐在暖桌旁必吃的甜橘子。" },
    { jp: "おんせん", moras: ["お","ん","せ","ん"], pitch: [0,1,1,1], romaji: "onsen", zhuyin: "ㄛ ㄣ ㄙㄝ ㄣ", zh: "溫泉", emoji: "♨️", note: "お＋ん＋せ＋ん！去日本最舒服的溫泉！" },
    { jp: "かわ", moras: ["か","わ"], pitch: [0,1], romaji: "kawa", zhuyin: "ㄎㄚ ㄨㄚ", zh: "河川", emoji: "🏞️", note: "か＋わ！圓肚子「わ（和）」，別跟往外踢的「れ」搞混喔！" },
    { jp: "にわ", moras: ["に","わ"], pitch: [0,1], romaji: "niwa", zhuyin: "ㄋㄧ ㄨㄚ", zh: "庭院", emoji: "🌿", note: "に＋わ！我們緣廊外的美麗花園。" },
    { jp: "ふとん", moras: ["ふ","と","ん"], pitch: [0,1,1], romaji: "futon", zhuyin: "ㄈㄨ ㄊㄛ ㄣ", zh: "棉被、日式被褥", emoji: "🛏️", note: "ふ＋と＋ん！睡起來暖呼呼的棉被。" },
    { jp: "ほん を よむ", moras: ["ほ","ん"," ","を"," ","よ","む"], pitch: [1,0,0,0,0,1,0], romaji: "hon o yomu", zhuyin: "ㄏㄛ ㄣ / ㄛ / ㄧㄛ ㄇㄨ", zh: "看書（讀書）", emoji: "📖", note: "✨ 完整日文句子解鎖！「を」當受詞橋樑（唸 o）！" },
    { jp: "うた を うたう", moras: ["う","た"," ","を"," ","う","た","う"], pitch: [0,1,0,0,0,0,1,1], romaji: "uta o utau", zhuyin: "ㄨ ㄊㄚ / ㄛ / ㄨ ㄊㄚ ㄨ", zh: "唱歌", emoji: "🎤", note: "✨ 100% 純 46 清音句子！全家大聲唸出來吧！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🌇 下次見喔",
      timeBadge: "🌇 傍晚 5:15｜金色夕陽石板坡道",
      img: "assets/lessons/L10/scene1.jpg",
      particleType: "sun",
      narration: "夕陽把石板坡道照成溫暖的蜜糖色，女兒和放學同路的好朋友在轉角揮手道別，{CAT}也在腳邊舉起小白爪說下次見！",
      question: "和好朋友說「下次見喔！／明天見！」最親切的道別語是哪一句？（每個字都認得囉！）",
      correctIdx: 0,
      choices: [
        { jp: "またね！", romaji: "mata ne!", label: "またね！" },
        { jp: "がんばって！", romaji: "ganbatte!", label: "がんばって！" },
        { jp: "はじめまして", romaji: "hajimemashite", label: "はじめまして" }
      ],
      wrongHint: "喵～「ま＋た＋ね」三個字你全都學過了，就是「下次見喔！」！",
      mainPhrase: {
        jp: "またね！",
        moras: ["ま", "た", "ね"],
        pitch: [0, 1, 0],
        romaji: "mata ne!",
        zh: "下次見喔！／回頭見！（100% 純已學假名！）",
        floatZh: "掰掰，明天再一起玩喔 🌇"
      },
      tip: "🎉 <b>自由造句體驗</b>：加上第 4 課的「あした（明天）」，變成 <b>「また あした ね！（明天見喔！）」</b>——每個字都是你會讀的清音！",
      dialogue: [
        { speaker: "👧 女兒", jp: "また あした ね！バイバイ！", romaji: "Mata ashita ne! Baibai!", zh: "明天見喔！掰掰！" },
        { speaker: "🐱 {CAT}", jp: "またね！きを つけて かえってね。", romaji: "Mata ne! Ki o tsukete kaette ne.", zh: "下次見！路上小心回家喔。" }
      ]
    },
    {
      id: 1,
      tabLabel: "💪 加油喔！",
      timeBadge: "🌙 晚上 8:00｜暖黃檯燈書桌前",
      img: "assets/lessons/L10/scene2.jpg",
      particleType: "sun",
      narration: "溫暖的黃色檯燈下，女兒喝著熱牛奶、認真練習最後幾個假名筆記。{CAT}坐在書桌邊高高舉起小爪子為她打氣！",
      question: "想幫正在努力念書、比賽或挑戰的家人朋友大聲打氣「加油！」，要說哪一句？",
      correctIdx: 1,
      choices: [
        { jp: "またね！", romaji: "mata ne!", label: "またね！" },
        { jp: "がんばって！", romaji: "ganbatte!", label: "がんばって！" },
        { jp: "おやすみ", romaji: "oyasumi", label: "おやすみ" }
      ],
      wrongHint: "喵～充滿力量與溫暖的打氣咒語就是「がんばって！（加油！）」喔！",
      mainPhrase: {
        jp: "がんばって！",
        moras: ["が", "ん", "ば", "っ", "て"],
        pitch: [0, 1, 1, 1, 0],
        romaji: "ganbatte!",
        zh: "加油喔！（幫家人打氣最棒的話）",
        floatZh: "你一定做得到，がんばって 💪"
      },
      tip: "💡 <b>小巧思</b>：回答別人的「がんばって！」可以笑著說 <b>「うん、がんばるよ！（嗯，我會加油的！）」</b>！",
      dialogue: [
        { speaker: "🐱 {CAT}", jp: "あと すこし！がんばって！", romaji: "Ato sukoshi! Ganbatte!", zh: "再一點點就完成 46 音了！加油！" },
        { speaker: "👧 女兒", jp: "うん、がんばるよ！", romaji: "Un, ganbaru yo!", zh: "嗯，我會加油的！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🏮 46清音慶功夜",
      timeBadge: "✨ 夏夜微風｜燈籠與螢火蟲緣廊慶功會",
      img: "assets/lessons/L10/scene3.jpg",
      particleType: "firefly",
      narration: "屋簷掛起溫暖紙燈籠，夏夜庭院的繡球花間飛舞著點點螢火蟲！{CAT}身旁擺著綁上金色緞帶的 46 音證書卷軸，爸爸媽媽和女兒一起開心地鼓掌慶賀！",
      question: "慶功夜大家看著庭院說「にわの ほたる、きれい！」，這句 100% 清音句子是什麼意思？",
      correctIdx: 2,
      choices: [
        { jp: "川裡的壽司真好吃", romaji: "kawa no sushi", label: "河川裡的壽司" },
        { jp: "書本裡的橘子", romaji: "hon no mikan", label: "書本裡的橘子" },
        { jp: "庭院的螢火蟲好漂亮！", romaji: "niwa no hotaru, kirei!", label: "庭院的螢火蟲好漂亮！" }
      ],
      wrongHint: "喵～拆開來讀就懂囉：「にわ（庭院）の ほたる（螢火蟲）、きれい（漂亮）」！",
      mainPhrase: {
        jp: "にわの ほたる、きれい！",
        moras: ["に","わ","の","ほ","た","る","き","れ","い"],
        pitch: [0,1,1,1,0,0,1,0,0],
        romaji: "niwa no hotaru, kirei!",
        zh: "庭院裡的螢火蟲好漂亮！（100% 純清音全讀懂！）",
        floatZh: "46 個清音全制霸！大慶祝 🏮"
      },
      tip: "🏆 <b>重大里程碑達成</b>：你已經認得全部 46 個平假名清音！接下來第 11 課濁音與第 12 課拗音只是在 46 音上加「兩點・小圈・縮小字」，你已經完成 85% 的路了！",
      dialogue: [
        { speaker: "👨‍👩 爸媽", jp: "46おん クリア、おめでとう！", romaji: "46-on kuria, omedetō!", zh: "46 音通關，恭喜妳！" },
        { speaker: "👧 女兒", jp: "にわの ほたる、ほんとうに きれい！", romaji: "Niwa no hotaru, hontō ni kirei!", zh: "庭院的螢火蟲真的好漂亮！" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "わ",
      prompt: "三胞胎終極對決！聽發音選出正確的假名：",
      audio: "わ",
      options: [{ jp: "ね", hint: "祢 → ne（內捲打結）" }, { jp: "れ", hint: "礼 → re（往外踢）" }, { jp: "わ", hint: "和 → wa（圓圓大肚子）" }],
      answer: 2,
      explain: "右邊圓圓胖胖往內收、來自「和」的是「わ (wa)」！"
    },
    {
      type: "kana_to_sound",
      targetKana: "を",
      prompt: "關於特別的假名「を」，下列哪個說法正確？",
      display: "を",
      audio: "を",
      options: [
        { label: "來自「遠」，現代發音同「お (o)」，專門當句子裡的受詞助詞" },
        { label: "唸作 wo，可以放在任何單字開頭" },
        { label: "來自「无」，唸鼻音 n" },
        { label: "來自「和」，唸作 wa" }
      ],
      answer: 0,
      explain: "「を」就是句子裡的受詞小橋樑（如 ほん を よむ），現代唸作 o！"
    },
    {
      type: "audio_to_kana",
      targetKana: "ん",
      prompt: "聽聽看這個占一整拍的鼻音是哪一個假名？",
      audio: "ん",
      options: [{ jp: "わ", hint: "和 → wa" }, { jp: "を", hint: "遠 → o" }, { jp: "ん", hint: "无 → n" }, { jp: "そ", hint: "曽 → so" }],
      answer: 2,
      explain: "長得像草寫英文 h/n、來自「无（無）」的鼻音「ん (n)」！"
    },
    {
      type: "word_decode",
      targetKana: "わ",
      prompt: "純清音拼讀考驗！「たいわん」和「にほん」是哪兩個地方？選出「たいわん」：",
      display: "たいわん",
      audio: "たいわん",
      options: [{ label: "🇹🇼 台灣" }, { label: "🇯🇵 日本" }, { label: "♨️ 溫泉" }, { label: "🍊 橘子" }],
      answer: 0,
      explain: "「た＋い＋わ＋ん ＝ たいわん（台灣）」！"
    },
    {
      type: "word_decode",
      targetKana: "を",
      prompt: "完整日文句子挑戰！「ほん を よむ」是什麼意思？",
      display: "ほん を よむ",
      audio: "ほん を よむ",
      options: [{ label: "🎤 唱歌" }, { label: "🍣 做壽司" }, { label: "📖 看書（讀書）" }, { label: "🛏️ 蓋棉被" }],
      answer: 2,
      explain: "「ほん（書）＋ を ＋ よむ（讀）＝ 看書」！你已經能看懂整句日文了！"
    }
  ]
});
