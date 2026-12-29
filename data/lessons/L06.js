window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 6,
  code: "L06",
  title: "第 6 課｜綜合複習 ①（あ〜な行尋寶）",
  subtitle: "25 假名大整理 ＋ 易混淆字特訓 ＋ 繪本尋寶遊戲",
  badge: "あ〜な行複習",
  type: "review",
  kanaFocus: ["あ","い","う","え","お","か","き","く","け","こ","さ","し","す","せ","そ","た","ち","つ","て","と","な","に","ぬ","ね","の"],
  reviewConfusables: ["a_o", "i_ko", "ki_sa", "sa_chi", "u_tsu", "ta_na", "ko_ni"],
  coverImg: "assets/lessons/L06/scene1.jpg",
  stampTitle: "前半場尋寶大師",
  warmupIntro: "恭喜走完前半場 25 個平假名！今天不急著塞新字，跟著{CAT}拿著藏寶圖在家裡展開「平假名尋寶大冒險」，把最容易搞混的雙胞胎假名一次分清楚！",
  // Track A: 100% strictly decodable 2-word phrases using ONLY あ〜な行 (25 kana)!
  decodableWords: [
    { jp: "あかい かさ", moras: ["あ","か","い"," ","か","さ"], pitch: [0,1,1,0,1,0], romaji: "akai kasa", zhuyin: "ㄚ ㄎㄚ ㄧ / ㄎㄚ ㄙㄚ", zh: "紅色的雨傘", emoji: "☂️", note: "走廊邊的紅色雨傘！形容詞＋名詞你已經自己讀懂啦！" },
    { jp: "あおい いす", moras: ["あ","お","い"," ","い","す"], pitch: [0,1,0,0,0,1], romaji: "aoi isu", zhuyin: "ㄚ ㄛ ㄧ / ㄧ ㄙㄨ", zh: "藍色的椅子", emoji: "🪑", note: "院子裡的椅子，綁著尋寶緞帶線索！" },
    { jp: "いけの さかな", moras: ["い","け","の"," ","さ","か","な"], pitch: [0,1,1,0,0,1,1], romaji: "ike no sakana", zhuyin: "ㄧ ㄎㄝ ㄋㄛ / ㄙㄚ ㄎㄚ ㄋㄚ", zh: "池塘裡的魚", emoji: "🐟", note: "用「の（的）」把兩個名詞連起來！" },
    { jp: "ねこの おかし", moras: ["ね","こ","の"," ","お","か","し"], pitch: [1,0,0,0,0,1,0], romaji: "neko no okashi", zhuyin: "ㄋㄝ ㄎㄛ ㄋㄛ / ㄛ ㄎㄚ ㄒㄧ", zh: "貓咪的點心", emoji: "🍪", note: "寶箱裡藏著貓咪最愛的點心！" },
    { jp: "ちいさい いぬ", moras: ["ち","い","さ","い"," ","い","ぬ"], pitch: [0,1,1,0,0,0,1], romaji: "chiisai inu", zhuyin: "ㄑㄧ ㄧ ㄙㄚ ㄧ / ㄧ ㄋㄨ", zh: "小小的狗狗", emoji: "🐶", note: "ち・い・さ・い ＝ 小小的！全部都是已學假名！" },
    { jp: "あきの つき", moras: ["あ","き","の"," ","つ","き"], pitch: [1,0,0,0,0,1], romaji: "aki no tsuki", zhuyin: "ㄚ ㄎㄧ ㄋㄛ / ㄘㄨ ㄎㄧ", zh: "秋天的月亮", emoji: "🌕", note: "超有詩意的日文詞組，每個字都認得！" },
    { jp: "いえの とけい", moras: ["い","え","の"," ","と","け","い"], pitch: [0,1,1,0,0,1,1], romaji: "ie no tokei", zhuyin: "ㄧ ㄝ ㄋㄛ / ㄊㄛ ㄎㄝ ㄧ", zh: "家裡的時鐘", emoji: "⏰", note: "記得家裡的物品都可以貼平假名便利貼喔！" },
    { jp: "すきな うた", moras: ["す","き","な"," ","う","た"], pitch: [0,1,1,0,0,1], romaji: "suki na uta", zhuyin: "ㄙㄨ ㄎㄧ ㄋㄚ / ㄨ ㄊㄚ", zh: "喜歡的歌", emoji: "🎵", note: "「すきな（喜歡的）」＋「うた（歌）」！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🗺️ 藏寶圖登場",
      timeBadge: "☀️ 週六上午｜陽光書房尋寶起跑",
      img: "assets/lessons/L06/scene1.jpg",
      particleType: "sun",
      narration: "{CAT}跳上矮書櫃，展開一張畫滿小肉球足跡的羊皮藏寶圖！女兒拿著放大鏡興奮地問：「第一個寶藏線索藏在哪裡？」",
      question: "藏寶圖上寫著「あかい かさ」與「いす」，先去院子找哪兩樣東西呢？",
      correctIdx: 0,
      choices: [
        { jp: "あかい かさ・いす", romaji: "akai kasa / isu", label: "紅雨傘和椅子" },
        { jp: "あおい くつ・かに", romaji: "aoi kutsu / kani", label: "藍鞋子和螃蟹" },
        { jp: "えき・とけい", romaji: "eki / tokei", label: "車站和時鐘" }
      ],
      wrongHint: "喵～再拼讀一次喔！「あかい＝紅色」「かさ＝雨傘」「いす＝椅子」！",
      mainPhrase: {
        jp: "あかい かさ",
        moras: ["あ", "か", "い", "か", "さ"],
        pitch: [0, 1, 1, 1, 0],
        romaji: "akai kasa",
        zh: "紅色的雨傘（100% 純已學假名！）",
        floatZh: "找到第一個藏寶線索囉 🗺️"
      },
      tip: "🏆 <b>實力大爆發</b>：這張藏寶圖上的線索全部都是你前 5 課學過的假名，不需要靠猜，真正用眼睛就能讀出來！",
      dialogue: [
        { speaker: "🐱 {CAT}", jp: "さあ、おうちの たからを さがそう！", romaji: "Sā, ouchi no takara o sagasō!", zh: "來吧，一起找家裡的寶藏！" },
        { speaker: "👧 女兒", jp: "あ！あかい かさ と いす だ！", romaji: "A! Akai kasa to isu da!", zh: "啊！是紅色的雨傘和椅子！" }
      ]
    },
    {
      id: 1,
      tabLabel: "🪷 庭院找線索",
      timeBadge: "🌿 上午 10:20｜錦鯉池塘與緣廊花園",
      img: "assets/lessons/L06/scene2.jpg",
      particleType: "petal",
      narration: "爸爸和女兒衝到院子裡，果然在緣廊邊看見紅雨傘，木椅子扶手上還綁著彩色緞帶！{CAT}輕快地踩著池塘邊的青苔石頭，回頭指著池裡悠游的錦鯉。",
      question: "池塘裡游來游去的「いけの さかな」是什麼意思呢？",
      correctIdx: 1,
      choices: [
        { jp: "ねこの くつ", romaji: "neko no kutsu", label: "貓咪的鞋子" },
        { jp: "いけの さかな", romaji: "ike no sakana", label: "池塘裡的魚" },
        { jp: "なつの つき", romaji: "natsu no tsuki", label: "夏天的月亮" }
      ],
      wrongHint: "喵～「いけ」是池塘、「の」是的、「さかな」是魚喔！",
      mainPhrase: {
        jp: "いけの さかな",
        moras: ["い", "け", "の", "さ", "か", "な"],
        pitch: [0, 1, 1, 0, 1, 1],
        romaji: "ike no sakana",
        zh: "池塘裡的魚（小錦鯉游啊游！）",
        floatZh: "第二個線索就在池塘邊 🪷"
      },
      tip: "💡 <b>超好用助詞「の」</b>：只要記得「A の B ＝ A 的 B」，你現在已經能自由組合幾十種日文短語（例：ねこの いえ＝貓咪的家、あきの うた＝秋天的歌）！",
      dialogue: [
        { speaker: "👨 爸爸", jp: "いけの さかな、きれい だね！", romaji: "Ike no sakana, kirei da ne!", zh: "池塘裡的魚好漂亮喔！" },
        { speaker: "👧 女兒", jp: "つぎは たたみの うえ だ！", romaji: "Tsugi wa tatami no ue da!", zh: "下一個線索在榻榻米上面！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🎁 打開寶箱！",
      timeBadge: "✨ 上午 10:45｜和室榻榻米寶藏時刻",
      img: "assets/lessons/L06/scene3.jpg",
      particleType: "sun",
      narration: "找到雕花木寶箱了！一打開，裡面裝滿繽紛的金平糖、紙鶴，還有一枚閃閃發光的金色貓爪勳章！爸爸媽媽和{CAT}一起拍手歡呼！",
      question: "寶箱裡寫著「ねこの おかし」，打開一看是什麼寶藏呢？",
      correctIdx: 2,
      choices: [
        { jp: "あおい かさ", romaji: "aoi kasa", label: "藍色的雨傘" },
        { jp: "ちかい えき", romaji: "chikai eki", label: "很近的車站" },
        { jp: "ねこの おかし", romaji: "neko no okashi", label: "貓咪的點心" }
      ],
      wrongHint: "喵～「ねこ（貓）」＋「の（的）」＋「おかし（點心）」喔！",
      mainPhrase: {
        jp: "ねこの おかし",
        moras: ["ね", "こ", "の", "お", "か", "し"],
        pitch: [1, 0, 0, 0, 1, 0],
        romaji: "neko no okashi",
        zh: "貓咪的點心！（尋寶大成功！）",
        floatZh: "尋寶成功！25 個平假名通關 🎁"
      },
      tip: "🎉 <b>前半場達成</b>：你已經扎實攻克一半以上的平假名！考過本課測驗後，別忘了順便去「🥋 五十音道場」玩易混淆字對決喔！",
      dialogue: [
        { speaker: "👧 女兒", jp: "やったー！ねこの おかし みつけた！", romaji: "Yattā! Neko no okashi mitsuketa!", zh: "太棒了！找到貓咪的點心了！" },
        { speaker: "🐱 {CAT}", jp: "すごい！25もじ ぜんぶ よめたね！", romaji: "Sugoi! 25 moji zenbu yometa ne!", zh: "好厲害！25 個假名全都會讀了呢！" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "き",
      prompt: "易混淆魔王戰 ①（一橫 vs 兩橫）：聽發音選出正確的字！",
      audio: "き",
      options: [{ jp: "さ", hint: "左 → sa（一橫）" }, { jp: "き", hint: "幾 → ki（兩橫）" }],
      answer: 1,
      explain: "兩條橫線像雙齒鑰匙的是「き (ki)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "た",
      prompt: "易混淆魔王戰 ②（都有左上十）：聽發音選出正確的字！",
      audio: "た",
      options: [{ jp: "た", hint: "太 → ta" }, { jp: "な", hint: "奈 → na" }],
      answer: 0,
      explain: "右邊簡潔像小「こ」的是「た (ta)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "う",
      prompt: "易混淆魔王戰 ③（有沒有頭頂小點）：聽發音選出正確的字！",
      audio: "う",
      options: [{ jp: "う", hint: "宇 → u（頭上有點）" }, { jp: "つ", hint: "川 → tsu（大海浪無點）" }],
      answer: 0,
      explain: "頭上有一點、來自「宇」的是「う (u)」！"
    },
    {
      type: "word_decode",
      targetKana: "さ",
      prompt: "尋寶短語拼讀！「あかい かさ」是什麼東西？",
      display: "あかい かさ",
      audio: "あかい かさ",
      options: [{ label: "☂️ 紅色的雨傘" }, { label: "🪑 藍色的椅子" }, { label: "🐟 池塘裡的魚" }, { label: "🐶 小小的狗狗" }],
      answer: 0,
      explain: "「あかい（紅色）＋ かさ（雨傘）＝ 紅色的雨傘」！"
    },
    {
      type: "word_decode",
      targetKana: "ぬ",
      prompt: "尋寶短語拼讀！「ちいさい いぬ」是什麼？",
      display: "ちいさい いぬ",
      audio: "ちいさい いぬ",
      options: [{ label: "🐱 貓咪的點心" }, { label: "🌕 秋天的月亮" }, { label: "🐶 小小的狗狗" }, { label: "⏰ 家裡的時鐘" }],
      answer: 2,
      explain: "「ちいさい（小小）＋ いぬ（狗）＝ 小小的狗狗」！"
    },
    {
      type: "kana_to_sound",
      targetKana: "に",
      prompt: "字源辨識！「に」跟「こ」怎麼分辨？選出正確敘述：",
      display: "に",
      audio: "に",
      options: [{ label: "「に」來自「仁」（左一豎＋右二），唸 ni" }, { label: "「に」來自「己」，唸 ko" }, { label: "「に」來自「以」，唸 i" }, { label: "「に」來自「奴」，唸 nu" }],
      answer: 0,
      explain: "沒錯！「に」比「こ」左邊多了一個人字旁，來自「仁」唸 ni！"
    }
  ]
});
