/**
 * Master Hiragana dictionary for 貓咪老師的日文小屋 (neko-japanese-n3)
 * Covers:
 *  - 46 Seion (清音) with Man'yōgana Kanji cursive etymology, Zhuyin hints, mouth tips, mnemonics, audio keys
 *  - 25 Dakuten / Handakuten (濁音・半濁音)
 *  - 33 Yōon (拗音)
 *  - Curated Confusable Kana Pairs (易混淆假名大魔王對決)
 */
(function () {
  const SEION_LIST = [
    // L01: あ行
    {
      char: "あ", romaji: "a", audio: "a", row: "あ行", col: 0, lesson: 1,
      zhuyin: "ㄚ", zhSound: "像「啊」",
      kanjiOrigin: { kanji: "安", evolution: "安 → 草書連筆繞圓 → あ", tip: "把「安」的寶蓋頭拉平，底下「女」字一筆繞成圓圈，就變成「あ」！唸法跟「安 (ān)」開頭一樣是 a！" },
      mnemonic: "像一顆頭上插著小葉子梗的圓圓紅蘋果（Apple），張大嘴巴喊「あ (a)」！",
      mouth: "嘴巴自然張大，短促清晰，不要拉長尾音。"
    },
    {
      char: "い", romaji: "i", audio: "i", row: "あ行", col: 1, lesson: 1,
      zhuyin: "ㄧ", zhSound: "像「伊」",
      kanjiOrigin: { kanji: "以", evolution: "以 → 左右兩撇簡化 → い", tip: "「以」字簡化到最後只剩左右兩筆（左長帶勾、右短圓潤），讀音就跟「以 (yǐ)」一樣是 i！" },
      mnemonic: "像兩條並排游水的小鯉魚，左邊長一點、右邊短一點，微笑唸「い (i)」！",
      mouth: "嘴角往兩側輕拉，像拍照說「起司」的微笑嘴型。"
    },
    {
      char: "う", romaji: "u", audio: "u", row: "あ行", col: 2, lesson: 1,
      zhuyin: "ㄨ（不嘟嘴）", zhSound: "介於「烏」與「鵝」之間",
      kanjiOrigin: { kanji: "宇", evolution: "宇 → 屋頂一點＋圓背 → う", tip: "「宇」字上面一點保留，底下的「于」簡化成一道大彎弧，發音就像「宇 (yǔ)」的母音 u！" },
      mnemonic: "像一隻弓起背伸懶腰的貓咪，頭上飄著一顆小光點，輕鬆唸「う (u)」！",
      mouth: "關鍵提醒：不像中文「烏」把嘴唇嘟成圓筒，嘴唇要放平、微微打開輕輕吐音！"
    },
    {
      char: "え", romaji: "e", audio: "e", row: "あ行", col: 3, lesson: 1,
      zhuyin: "ㄝ", zhSound: "像「耶」的尾音",
      kanjiOrigin: { kanji: "衣", evolution: "衣 → 連筆寫成 Z 字尾 → え", tip: "「衣」字草書連寫：上方一點，底下像優雅的「之／Z」字甩出尾巴，古音讀作 e！" },
      mnemonic: "像一隻歪頭驚訝的優雅小鶴，抬起翅膀說「え？（咦？真的嗎？）」",
      mouth: "嘴角微往兩邊拉開，比「い」再張開一點，短促唸出「ㄝ」。"
    },
    {
      char: "お", romaji: "o", audio: "o", row: "あ行", col: 4, lesson: 1,
      zhuyin: "ㄛ", zhSound: "像「喔」",
      kanjiOrigin: { kanji: "於", evolution: "於 → 繞圓＋右上小點 → お", tip: "「於」字右邊草書濃縮成右上角的小點，左邊連筆繞成大圓圈，跟「あ」最大差別就是它頭頂沒穿出去、右上多一點！" },
      mnemonic: "像一隻蜷成圓圓毛球的小貓，右上角飄著一顆小毛線球，驚喜喊「お！(喔！)」",
      mouth: "嘴唇圍成可愛的小圓圈，固定不動短促唸出「ㄛ」。"
    },

    // L02: か行
    {
      char: "か", romaji: "ka", audio: "ka", row: "か行", col: 0, lesson: 2,
      zhuyin: "ㄎㄚ", zhSound: "像「咖」",
      kanjiOrigin: { kanji: "加", evolution: "加 → 「力」＋右邊「口」變一點 → か", tip: "左邊根本就是中文的「力」，右邊原本的「口」草書簡化成一小點！合起來就是「加 (jiā → ka)」！" },
      mnemonic: "咖啡（ka）需要用「力」加上一顆糖，就是「か」！",
      mouth: "舌根輕貼軟顎彈開送氣，像輕聲唸「咖」但不必過重送氣。"
    },
    {
      char: "き", romaji: "ki", audio: "ki", row: "か行", col: 1, lesson: 2,
      zhuyin: "ㄎㄧ", zhSound: "像「奇」輕聲",
      kanjiOrigin: { kanji: "幾", evolution: "幾 → 兩橫斜豎＋底弧 → き", tip: "由「幾」字草書演變而來，兩條橫線加斜豎，底下彎成半個圓弧（手寫體底部常分開，印刷體偶爾連起來）。" },
      mnemonic: "長得超像一把古老的鑰匙（Key），兩排齒痕加下方圓環，唸「き (ki)」！",
      mouth: "「ㄎ」接微笑母音「ㄧ」，輕巧清脆。"
    },
    {
      char: "く", romaji: "ku", audio: "ku", row: "か行", col: 2, lesson: 2,
      zhuyin: "ㄎㄨ（不嘟嘴）", zhSound: "像「哭」不嘟嘴",
      kanjiOrigin: { kanji: "久", evolution: "久 → 一筆折角 → く", tip: "把「久」字快寫簡化成俐落的「＜」一筆折線！唸起來像「哭 (ku)」！" },
      mnemonic: "像布穀鳥（Cuckoo）張開尖尖的小鳥嘴「＜」，咕咕叫著「く (ku)」！",
      mouth: "嘴唇放平不嘟圓，乾脆短促發出 ku。"
    },
    {
      char: "け", romaji: "ke", audio: "ke", row: "か行", col: 3, lesson: 2,
      zhuyin: "ㄎㄝ", zhSound: "像英文 K 開頭",
      kanjiOrigin: { kanji: "計", evolution: "計 → 「言」變一豎、「十」保留 → け", tip: "左邊一豎是「言」字旁簡化，右邊幾乎保留了完整的「十」！就是「計 (jì → ke)」！" },
      mnemonic: "左邊一扇門、右邊一個十字窗，打開看到大蛋糕（Cake 的 ke）！",
      mouth: "清脆唸出 k + e（ㄝ），不要拖成「ㄎㄟ」。"
    },
    {
      char: "こ", romaji: "ko", audio: "ko", row: "か行", col: 4, lesson: 2,
      zhuyin: "ㄎㄛ", zhSound: "像「摳」短音",
      kanjiOrigin: { kanji: "己", evolution: "己 → 上下兩條微笑弧線 → こ", tip: "把「己」字中間的豎線拿掉，只留上面和下面兩條微微彎曲的橫線，就成了「こ」！" },
      mnemonic: "像兩條面對面游水的金色小錦鯉（Koi），唸「こ (ko)」！",
      mouth: "嘴唇微圓唸 k + o（ㄛ），乾淨俐落。"
    },

    // L03: さ行
    {
      char: "さ", romaji: "sa", audio: "sa", row: "さ行", col: 0, lesson: 3,
      zhuyin: "ㄙㄚ", zhSound: "像「撒」",
      kanjiOrigin: { kanji: "左", evolution: "左 → 一橫斜豎＋底弧 → さ", tip: "「左」字草書！跟「き」長得像雙胞胎，但「さ」只有「一條橫線」（「左」只有一橫，「幾」比較複雜有兩橫）。" },
      mnemonic: "只有一條橫線的微笑小臉，開開心心吃壽司（sa）！",
      mouth: "舌尖接近上齒背輕輕吐出氣流 s + a。"
    },
    {
      char: "し", romaji: "shi", audio: "shi", row: "さ行", col: 1, lesson: 3,
      zhuyin: "ㄒㄧ", zhSound: "像「西」",
      kanjiOrigin: { kanji: "之", evolution: "之 → 順暢彎成魚鉤 → し", tip: "把「之」字一筆滑下去再往右彎上去，變成超好記的大勾勾！發音是 shi（不是 si 喔）。" },
      mnemonic: "像一根彎彎的釣魚鉤（或小貓翹起的尾巴），安靜噓一聲「し (shi)」！",
      mouth: "注意不是「ㄙㄧ」，是像中文「西（ㄒㄧ）」一樣溫柔清亮的音！"
    },
    {
      char: "す", romaji: "su", audio: "su", row: "さ行", col: 2, lesson: 3,
      zhuyin: "ㄙㄨ（不嘟嘴）", zhSound: "像「蘇」輕柔版",
      kanjiOrigin: { kanji: "寸", evolution: "寸 → 一橫直下繞個小圈 → す", tip: "「寸」字草書一筆寫下來，中間原本的一點繞成小圓圈再往左收尾，就是「す」！" },
      mnemonic: "像一條捲起來的壽司捲（Sushi）或滑梯迴旋，唸「す (su)」！",
      mouth: "嘴唇放平不嘟嘴，舌尖輕吹氣流唸 su。"
    },
    {
      char: "せ", romaji: "se", audio: "se", row: "さ行", col: 3, lesson: 3,
      zhuyin: "ㄙㄝ", zhSound: "像「塞」的輕短音",
      kanjiOrigin: { kanji: "世", evolution: "世 → 簡化少一豎 → せ", tip: "超好認！就是把中文的「世」字少寫左邊一豎，留住整體輪廓，台語「世界 (sè-kài)」開頭就是 se！" },
      mnemonic: "就是「世界（せかい）」的「世」字變圓潤版，一眼就認得！",
      mouth: "輕輕唸出 s + e（ㄝ），短促清晰。"
    },
    {
      char: "そ", romaji: "so", audio: "so", row: "さ行", col: 4, lesson: 3,
      zhuyin: "ㄙㄛ", zhSound: "像「搜」短音",
      kanjiOrigin: { kanji: "曽", evolution: "曽 → 連筆寫成 Z＋C → そ", tip: "來自「曽（曾）」字草書，上面寫個小 Z、下面連著一個圓弧 C，一筆到底像縫衣針線（Sew）！" },
      mnemonic: "像一筆畫出的蜿蜒小路或飛翔的燕子，指向天空（そら）唸「そ (so)」！",
      mouth: "嘴唇微圓唸 s + o（ㄛ），穩定不滑音。"
    },

    // L04: た行
    {
      char: "た", romaji: "ta", audio: "ta", row: "た行", col: 0, lesson: 4,
      zhuyin: "ㄊㄚ", zhSound: "像「他」",
      kanjiOrigin: { kanji: "太", evolution: "太 → 左邊「十」＋右邊「こ」 → た", tip: "「太 (tài)」字草書！左邊像一個斜「十」，右邊是下面兩筆簡化成的小「こ」，讀音跟「太」一樣是 ta！" },
      mnemonic: "長得就像英文字母「t」配一個小「a」的影子，唸「た (ta)」超直覺！",
      mouth: "舌尖輕抵上齒齦彈開，發 t + a，氣流比中文「他」稍微柔和一點。"
    },
    {
      char: "ち", romaji: "chi", audio: "chi", row: "た行", col: 1, lesson: 4,
      zhuyin: "ㄑㄧ", zhSound: "像「七」",
      kanjiOrigin: { kanji: "知", evolution: "知 → 一橫＋數字 5 的輪廓 → ち", tip: "來自「知」字草書，長得像反方向的「さ」或阿拉伯數字「5」！唸音是 chi（不是 ti）。" },
      mnemonic: "長得超像一個微笑的數字「5」，五根手指比讚（Cheer!）唸「ち (chi)」！",
      mouth: "跟中文「七（ㄑㄧ）」非常接近，輕快清亮！"
    },
    {
      char: "つ", romaji: "tsu", audio: "tsu", row: "た行", col: 2, lesson: 4,
      zhuyin: "ㄘㄨ（不嘟嘴）", zhSound: "像「粗」輕快版",
      kanjiOrigin: { kanji: "川", evolution: "川 → 三筆連成大海浪 → つ", tip: "「川」字草書三劃連成一條捲起的大弧線，就像海嘯（Tsunami）的浪頭，唸 tsu！" },
      mnemonic: "像一道向前捲起的海浪（Tsunami），也像小貓彎彎的笑眼睛，唸「つ (tsu)」！",
      mouth: "舌尖先頂住上齒背再瞬間放氣成「ㄘ」＋平唇「ㄨ」，不是 tu 也不是 chu 喔！"
    },
    {
      char: "て", romaji: "te", audio: "te", row: "た行", col: 3, lesson: 4,
      zhuyin: "ㄊㄝ", zhSound: "像「貼」去 ㄧ 音",
      kanjiOrigin: { kanji: "天", evolution: "天 → 一橫向下大彎 → て", tip: "「天」字快寫只留上一橫跟底下彎勾！而且日文的「手」就唸「て」，想像伸出一隻彎彎的手掌！" },
      mnemonic: "像一隻彎起來想牽住爸媽的手（て），也像小狗翹起來的尾巴！",
      mouth: "輕輕唸 t + e（ㄝ），不拉長。"
    },
    {
      char: "と", romaji: "to", audio: "to", row: "た行", col: 4, lesson: 4,
      zhuyin: "ㄊㄛ", zhSound: "像「托」",
      kanjiOrigin: { kanji: "止", evolution: "止 → 一短豎插在 C 弧上 → と", tip: "來自「止」字草書，腳趾頭（Toe）被一根小木刺扎到趕快「停（止）」下來，唸「と (to)」！" },
      mnemonic: "像一隻可愛的兔子耳朵配圓圓腳掌，或是腳趾（Toe）踩到小樹枝，唸「と (to)」！",
      mouth: "嘴唇小圓唸 t + o（ㄛ），清脆短促。"
    },

    // L05: な行
    {
      char: "な", romaji: "na", audio: "na", row: "な行", col: 0, lesson: 5,
      zhuyin: "ㄋㄚ", zhSound: "像「那」",
      kanjiOrigin: { kanji: "奈", evolution: "奈 → 左上「大」變十、右下「示」打結 → な", tip: "「奈 (nài)」字草書演變而來，開頭就是 na！左上像「た」的十，右下是一點加打結小尾巴。" },
      mnemonic: "像一個綁著可愛蝴蝶結的小小禮物（な），唸「な (na)」！",
      mouth: "舌尖輕碰上齒齦發鼻音 n + a。"
    },
    {
      char: "に", romaji: "ni", audio: "ni", row: "な行", col: 1, lesson: 5,
      zhuyin: "ㄋㄧ", zhSound: "像「妮」",
      kanjiOrigin: { kanji: "仁", evolution: "仁 → 人字旁一豎＋「二」 → に", tip: "太好記了！左邊一豎就是「仁」的人字旁，右邊根本就是中文的「二（日文也唸 に）」！" },
      mnemonic: "左邊站一個人、右邊寫個「二」，就是仁慈的「仁」→ 唸「に (ni)」！",
      mouth: "微笑嘴型唸「ㄋㄧ」，輕柔自然。"
    },
    {
      char: "ぬ", romaji: "nu", audio: "nu", row: "な行", col: 2, lesson: 5,
      zhuyin: "ㄋㄨ（不嘟嘴）", zhSound: "像「奴」平唇版",
      kanjiOrigin: { kanji: "奴", evolution: "奴 → 「女」＋「又」繞個結 → ぬ", tip: "「奴 (nú)」字草書！左邊像「女」，右邊「又」多繞出一個小蝴蝶結（跟「め（女）」差別就在有沒有尾巴打結！）。" },
      mnemonic: "像用筷子捲起來的拉麵（Noodles）尾端打了個可愛的小圈結，唸「ぬ (nu)」！",
      mouth: "鼻音 n 配平唇 u，嘴唇不必嘟成圓筒。"
    },
    {
      char: "ね", romaji: "ne", audio: "ne", row: "な行", col: 3, lesson: 5,
      zhuyin: "ㄋㄝ", zhSound: "像「捏」去 ㄧ",
      kanjiOrigin: { kanji: "祢", evolution: "祢 → 一豎＋右邊繞折打結 → ね", tip: "來自「祢（稱）」字草書，尾巴像「ねこ（貓）」捲起來的小圈圈！" },
      mnemonic: "一棵樹旁趴著捲尾巴的貓咪（ねこ），「ね」尾巴往內捲個圈，就是貓咪的「ね」！",
      mouth: "輕輕唸出 n + e（ㄝ），親切溫柔。"
    },
    {
      char: "の", romaji: "no", audio: "no", row: "な行", col: 4, lesson: 5,
      zhuyin: "ㄋㄛ", zhSound: "像「諾」",
      kanjiOrigin: { kanji: "乃", evolution: "乃 → 一筆優雅圓捲 → の", tip: "「乃」字草書一筆寫圓！台灣招牌常看到的「の（的）」就是它，最熟悉的老朋友！" },
      mnemonic: "像禁止符號（No!）的斜線捲成一顆圓圓的瑞士捲，唸「の (no)」！",
      mouth: "嘴唇微圓唸 n + o（ㄛ）。"
    },

    // L07: は行
    {
      char: "は", romaji: "ha", audio: "ha", row: "は行", col: 0, lesson: 7,
      zhuyin: "ㄏㄚ", zhSound: "像「哈」",
      kanjiOrigin: { kanji: "波", evolution: "波 → 三點水變一豎＋右邊「皮」打結 → は", tip: "「波」字草書！左邊一豎像「に」，右邊是「一橫＋打結（只有一橫喔，兩橫才是 ほ）」！" },
      mnemonic: "只有一條橫線的開心笑臉，大笑三聲「ははは（哈哈哈）」！",
      mouth: "輕輕呵氣發 h + a，像對窗戶哈一口氣（注意當助詞或「こんにちは」裡唸 wa）。"
    },
    {
      char: "ひ", romaji: "hi", audio: "hi", row: "は行", col: 1, lesson: 7,
      zhuyin: "ㄏㄧ", zhSound: "像「希」輕柔版",
      kanjiOrigin: { kanji: "比", evolution: "比 → 一筆大笑嘴弧 → ひ", tip: "「比」字草書連成一條超可愛的微笑大圓弧，唸起來像開心偷笑「ひひ（嘻嘻）」！" },
      mnemonic: "像一張裂開嘴大笑的臉（He-he!），兩邊嘴角翹高高，唸「ひ (hi)」！",
      mouth: "舌面微抬輕送氣流，介於「ㄏㄧ」與「ㄒㄧ」之間。"
    },
    {
      char: "ふ", romaji: "fu", audio: "fu", row: "は行", col: 2, lesson: 7,
      zhuyin: "ㄈㄨ／ㄏㄨ之間", zhSound: "輕吹蠟燭的「呼」",
      kanjiOrigin: { kanji: "不", evolution: "不 → 上一點、中彎、左右兩點 → ふ", tip: "「不」字草書拆成四個靈巧小筆畫，排起來剛好就像雄偉的富士山（Fuji）！" },
      mnemonic: "超像積著白雪的富士山（Fuji-san）加上左右兩朵小雲，吹一口氣唸「ふ (fu)」！",
      mouth: "關鍵提醒：上下嘴唇留一條小縫輕輕吹氣（像吹涼熱湯），不要用上牙咬下唇！"
    },
    {
      char: "へ", romaji: "he", audio: "he", row: "は行", col: 3, lesson: 7,
      zhuyin: "ㄏㄝ", zhSound: "像「黑」短音",
      kanjiOrigin: { kanji: "部", evolution: "部 → 右耳旁頂端簡化成一座小山 → へ", tip: "「部」字右耳旁草書簡化成一座小山丘！平假名和片假名長得幾乎一模一樣，買一送一！" },
      mnemonic: "像一座左短右長的小山丘（或貓咪開心的瞇瞇眼 ∧），唸「へ (he)」！",
      mouth: "輕柔呼氣唸 h + e（ㄝ）。"
    },
    {
      char: "ほ", romaji: "ho", audio: "ho", row: "は行", col: 4, lesson: 7,
      zhuyin: "ㄏㄛ", zhSound: "像「呵」",
      kanjiOrigin: { kanji: "保", evolution: "保 → 人字旁變一豎＋「呆」變兩橫打結 → ほ", tip: "「保」字草書！跟「は」長很像，但「ほ」頭上戴了一頂帽子（有「兩條橫線」，而且豎筆不穿出最上橫）！" },
      mnemonic: "戴了帽子的聖誕老公公（有兩條橫線），笑著喊「ほほほ (Ho ho ho!)」！",
      mouth: "嘴唇小圓輕呼氣唸 h + o（ㄛ）。"
    },

    // L08: ま行
    {
      char: "ま", romaji: "ma", audio: "ma", row: "ま行", col: 0, lesson: 8,
      zhuyin: "ㄇㄚ", zhSound: "像「媽」",
      kanjiOrigin: { kanji: "末", evolution: "末 → 兩橫一豎下打結 → ま", tip: "「末 (mò)」字草書！上面兩橫保留，底下一豎穿過去打個圈。跟「ほ」比起來它沒有左邊那一豎！" },
      mnemonic: "媽媽（ママ）戴著兩條圍巾牽著小手，頭頂有突出來一點，唸「ま (ma)」！",
      mouth: "雙唇輕閉再打開，發清脆的 m + a。"
    },
    {
      char: "み", romaji: "mi", audio: "mi", row: "ま行", col: 1, lesson: 8,
      zhuyin: "ㄇㄧ", zhSound: "像「咪」",
      kanjiOrigin: { kanji: "美", evolution: "美 → 數字 21 般的優雅曲線 → み", tip: "「美 (měi)」字草書濃縮成「2」加一撇「1」！誰最美？「21 歲的自己（Me）」唸「み (mi)」！" },
      mnemonic: "長得超像一個優雅的「21」，加上貓咪最愛叫的「咪（み）」，一下就記牢！",
      mouth: "雙唇輕閉接微笑母音 i，唸「咪」。"
    },
    {
      char: "む", romaji: "mu", audio: "mu", row: "ま行", col: 2, lesson: 8,
      zhuyin: "ㄇㄨ（不嘟嘴）", zhSound: "像「姆」平唇版",
      kanjiOrigin: { kanji: "武", evolution: "武 → 一橫一豎打圈上翹＋右上點 → む", tip: "「武」字草書，右下角彎出去像小乳牛翹尾巴，右上角還有一顆小點點！" },
      mnemonic: "像一頭仰頭「哞～（Moo!）」叫的小乳牛，右上角還有飛舞的小泡泡，唸「む (mu)」！",
      mouth: "雙唇輕閉後放平吐出 m + u。"
    },
    {
      char: "め", romaji: "me", audio: "me", row: "ま行", col: 3, lesson: 8,
      zhuyin: "ㄇㄝ", zhSound: "像「咩」去 ㄧ",
      kanjiOrigin: { kanji: "女", evolution: "女 → 兩筆畫圓不打結 → め", tip: "就是簡化變圓的「女」字！記得嗎：「ぬ（奴）」尾巴多打一個結，「め（女）」乾乾淨淨「沒有尾巴結」！" },
      mnemonic: "像一隻可愛的圓圓大眼睛（日文的眼睛正好就唸 め！），乾乾淨淨沒打結！",
      mouth: "雙唇輕閉後清脆唸出 m + e（ㄝ）。"
    },
    {
      char: "も", romaji: "mo", audio: "mo", row: "ま行", col: 4, lesson: 8,
      zhuyin: "ㄇㄛ", zhSound: "像「摸」",
      kanjiOrigin: { kanji: "毛", evolution: "毛 → 兩條橫線＋彎鉤 → も", tip: "太直覺了！就是把中文的「毛 (máo)」字上面的小撇拿掉、再把彎鉤拉大，唸「も (mo)」！" },
      mnemonic: "像一根掛了兩條小魚餌的釣魚鉤，想釣「更多（More）」魚，唸「も (mo)」！",
      mouth: "嘴唇微圓唸 m + o（ㄛ）。"
    },

    // L09: や行・ら行
    {
      char: "や", romaji: "ya", audio: "ya", row: "や行", col: 0, lesson: 9,
      zhuyin: "ㄧㄚ", zhSound: "像「呀」",
      kanjiOrigin: { kanji: "也", evolution: "也 → 圓弧＋一點＋長斜豎 → や", tip: "跟中文的「也 (yě)」幾乎長得一模一樣，只是線條變圓潤，讀音是 ya！" },
      mnemonic: "像一頭有著彎彎長角的可愛氂牛（Yak），開心地說「や！(呀！)」",
      mouth: "先微笑「ㄧ」再滑到張口「ㄚ」，自然合成「呀」。"
    },
    {
      char: "ゆ", romaji: "yu", audio: "yu", row: "や行", col: 2, lesson: 9,
      zhuyin: "ㄧㄨ（不嘟嘴）", zhSound: "像「優」平唇版",
      kanjiOrigin: { kanji: "由", evolution: "由 → 圓圈魚身＋中豎貫穿 → ゆ", tip: "來自「由 (yóu)」字草書，一筆畫出圓圓的熱帶魚身，再從中間直穿過去！日本溫泉布簾常寫的就是這個「ゆ（湯）」！" },
      mnemonic: "像一條游在溫泉裡的小魚（也是日本澡堂布簾上的 ゆ！），唸「ゆ (yu)」！",
      mouth: "由 i 平滑過渡到平唇 u，短促清晰。"
    },
    {
      char: "よ", romaji: "yo", audio: "yo", row: "や行", col: 4, lesson: 9,
      zhuyin: "ㄧㄛ", zhSound: "像「優」偏「喔」",
      kanjiOrigin: { kanji: "与", evolution: "与（與）→ 右短橫＋一豎下打結 → よ", tip: "「与（與）」字草書！像一根掛著圓圓溜溜球（Yo-yo）的小木架，簡潔又好記！" },
      mnemonic: "上面一隻手、底下掛著一顆圓圓的溜溜球（Yo-yo），唸「よ (yo)」！",
      mouth: "由 i 滑向圓唇 o（ㄛ），乾淨有精神。"
    },
    {
      char: "ら", romaji: "ra", audio: "ra", row: "ら行", col: 0, lesson: 9,
      zhuyin: "ㄌㄚ（輕彈舌）", zhSound: "介於「拉」與「啦」",
      kanjiOrigin: { kanji: "良", evolution: "良 → 頭上一點＋圓肚子 → ら", tip: "「良 (liáng)」字草書，看起來像數字「5」但上面一橫變成斜斜的一點（跟「ち」區分開喔！）。" },
      mnemonic: "像一隻翹著小耳朵蹲坐的可愛兔子（Rabbit），頭頂一短點，唸「ら (ra)」！",
      mouth: "關鍵提醒：日文ら行不是英文捲舌 R！舌尖輕輕彈一下上顎齒齦（介於 ㄌ 與 ㄖ 之間）！"
    },
    {
      char: "り", romaji: "ri", audio: "ri", row: "ら行", col: 1, lesson: 9,
      zhuyin: "ㄌㄧ（輕彈舌）", zhSound: "像「里」輕彈版",
      kanjiOrigin: { kanji: "利", evolution: "利 → 右邊「刂（立刀旁）」保留 → り", tip: "超好記！就是「利 (lì)」字右邊的立刀旁「刂」！跟「い」最大差別是「り」右邊比較長且向內彎下來！" },
      mnemonic: "像兩根隨風輕擺的蘆葦葉（Reed），左短右長向下滑，唸「り (ri)」！",
      mouth: "舌尖輕彈上顎接微笑 i，切記不要捲舌。"
    },
    {
      char: "る", romaji: "ru", audio: "ru", row: "ら行", col: 2, lesson: 9,
      zhuyin: "ㄌㄨ（輕彈舌）", zhSound: "像「魯」平唇輕彈",
      kanjiOrigin: { kanji: "留", evolution: "留 → 數字 3 尾端捲圈 → る", tip: "「留 (liú)」字草書！長得像數字 3 底下捲起一顆小紅寶石（Ruby）——記得「る」有捲圈、「ろ」沒捲圈！" },
      mnemonic: "數字 3 抱著一顆圓圓的紅寶石（Ruby）捨不得放開（「留」下來！），唸「る (ru)」！",
      mouth: "舌尖輕彈接平唇 u。"
    },
    {
      char: "れ", romaji: "re", audio: "re", row: "ら行", col: 3, lesson: 9,
      zhuyin: "ㄌㄝ（輕彈舌）", zhSound: "像「雷」短音",
      kanjiOrigin: { kanji: "礼", evolution: "礼（禮）→ 一豎＋折線向外翹尾 → れ", tip: "來自「礼 (lǐ)」字草書！跟「ね」「わ」是三胞胎：記住「れ」尾巴往外踢出去（像跑步 Ready Go!）。" },
      mnemonic: "左邊豎起起跑線、右邊一腳往外帥氣踢出去（Ready!），尾巴不打結，唸「れ (re)」！",
      mouth: "舌尖輕彈上顎接 e（ㄝ）。"
    },
    {
      char: "ろ", romaji: "ro", audio: "ro", row: "ら行", col: 4, lesson: 9,
      zhuyin: "ㄌㄛ（輕彈舌）", zhSound: "像「囉」輕彈版",
      kanjiOrigin: { kanji: "呂", evolution: "呂 → 兩個口連筆寫成數字 3 → ろ", tip: "「呂 (lǚ)」字草書！跟「る」幾乎一樣，只是底下空空的沒抱紅寶石，就像打開的馬路（Road）！" },
      mnemonic: "像一個敞開的數字「3」，把紅寶石留在「る」了，這裡空空如也像條馬路（Road），唸「ろ (ro)」！",
      mouth: "舌尖輕彈接圓唇 o（ㄛ）。"
    },

    // L10: わ行・ん
    {
      char: "わ", romaji: "wa", audio: "wa", row: "わ行", col: 0, lesson: 10,
      zhuyin: "ㄨㄚ", zhSound: "像「哇」",
      kanjiOrigin: { kanji: "和", evolution: "和 → 禾木旁變一豎＋右口變大圓弧 → わ", tip: "「和 (hé / 日音 wa)」字草書！跟「ね」「れ」三胞胎比一比：「わ」右邊是「圓圓胖胖的大肚子（往內收）」！" },
      mnemonic: "像一隻有著圓圓大肚子的小天鵝（Swan），驚嘆喊「わ！(哇！)」",
      mouth: "嘴唇微收再輕快展開成 w + a，比中文「哇」更輕盈。"
    },
    {
      char: "を", romaji: "o (wo)", audio: "wo", row: "わ行", col: 4, lesson: 10,
      zhuyin: "ㄛ", zhSound: "現代發音同「お」",
      kanjiOrigin: { kanji: "遠", evolution: "遠 → 草書濃縮成三筆 → を", tip: "來自「遠」字草書！這個字超特別——它「只當句子裡的受詞助詞」（例如「おかし を たべる」），現代日文就唸「お (o)」！" },
      mnemonic: "像一個正在跳跨欄的運動員（Whoa!），專門負責在句子裡當「受詞小橋樑」！",
      mouth: "現代標準日語發音與「お (o)」相同，打字時則輸入 wo。"
    },
    {
      char: "ん", romaji: "n", audio: "n", row: "ん", col: 0, lesson: 10,
      zhuyin: "ㄣ（鼻音）", zhSound: "閉口輕哼「嗯」",
      kanjiOrigin: { kanji: "无", evolution: "无（無）→ 寫成草寫英文字母 h → ん", tip: "「无（無）」字草書！長得超像手寫英文小寫「h」或「n」，是日文唯一單獨占一拍的撥音（鼻音），絕不會出現在單字第一個字！" },
      mnemonic: "長得像英文字母「n」拉長了一條腿，輕輕從鼻子哼出一整拍「ん (n)」！",
      mouth: "這是一個完整節拍（要給它足夠時間喔！），發音會順著後面那個字的嘴型自然變化。"
    }
  ];

  // 25 Dakuten & Handakuten (L11)
  const DAKUTEN_LIST = [
    { char: "が", base: "か", mark: "゛", romaji: "ga", audio: "ga", row: "が行", zhuyin: "ㄍㄚ", lesson: 11, tip: "か 加上兩點濁音「゛」，喉嚨振動變濁厚 → ga！" },
    { char: "ぎ", base: "き", mark: "゛", romaji: "gi", audio: "gi", row: "が行", zhuyin: "ㄍㄧ", lesson: 11, tip: "き ＋ ゛ → gi（像「給」的開頭聲母＋ㄧ）" },
    { char: "ぐ", base: "く", mark: "゛", romaji: "gu", audio: "gu", row: "が行", zhuyin: "ㄍㄨ", lesson: 11, tip: "く ＋ ゛ → gu（嘴唇同樣放平不嘟圓）" },
    { char: "げ", base: "け", mark: "゛", romaji: "ge", audio: "ge", row: "が行", zhuyin: "ㄍㄝ", lesson: 11, tip: "け ＋ ゛ → ge（げんき＝元氣！）" },
    { char: "ご", base: "こ", mark: "゛", romaji: "go", audio: "go", row: "が行", zhuyin: "ㄍㄛ", lesson: 11, tip: "こ ＋ ゛ → go（ごはん＝飯！）" },

    { char: "ざ", base: "さ", mark: "゛", romaji: "za", audio: "za", row: "ざ行", zhuyin: "ㄗㄚ（聲帶震動）", lesson: 11, tip: "さ ＋ ゛ → za（像英文 z + a）" },
    { char: "じ", base: "し", mark: "゛", romaji: "ji", audio: "ji", row: "ざ行", zhuyin: "ㄐㄧ", lesson: 11, tip: "し ＋ ゛ → ji（最常見的「じ」，像英文 J + i）" },
    { char: "ず", base: "す", mark: "゛", romaji: "zu", audio: "zu", row: "ざ行", zhuyin: "ㄗㄨ", lesson: 11, tip: "す ＋ ゛ → zu（ちず＝地圖、みず＝水！）" },
    { char: "ぜ", base: "せ", mark: "゛", romaji: "ze", audio: "ze", row: "ざ行", zhuyin: "ㄗㄝ", lesson: 11, tip: "せ ＋ ゛ → ze（かぜ＝風！）" },
    { char: "ぞ", base: "そ", mark: "゛", romaji: "zo", audio: "zo", row: "ざ行", zhuyin: "ㄗㄛ", lesson: 11, tip: "そ ＋ ゛ → zo（かぞく＝家族！）" },

    { char: "だ", base: "た", mark: "゛", romaji: "da", audio: "da", row: "だ行", zhuyin: "ㄉㄚ", lesson: 11, tip: "た ＋ ゛ → da（ただいま＝我回來了！）" },
    { char: "ぢ", base: "ち", mark: "゛", romaji: "ji (di)", audio: "di", row: "だ行", zhuyin: "ㄐㄧ（同 じ）", lesson: 11, tip: "ち ＋ ゛ → 現代發音同「じ」，只出現在少數連濁詞（如 はなぢ 流鼻血）" },
    { char: "づ", base: "つ", mark: "゛", romaji: "zu (du)", audio: "du", row: "だ行", zhuyin: "ㄗㄨ（同 ず）", lesson: 11, tip: "つ ＋ ゛ → 現代發音同「ず」，偶爾出現在連濁詞（如 つづく 繼續）" },
    { char: "で", base: "て", mark: "゛", romaji: "de", audio: "de", row: "だ行", zhuyin: "ㄉㄝ", lesson: 11, tip: "て ＋ ゛ → de（でんしゃ＝電車！）" },
    { char: "ど", base: "と", mark: "゛", romaji: "do", audio: "do", row: "だ行", zhuyin: "ㄉㄛ", lesson: 11, tip: "と ＋ ゛ → do（まど＝窗戶、こども＝小孩！）" },

    { char: "ば", base: "は", mark: "゛", romaji: "ba", audio: "ba", row: "ば行", zhuyin: "ㄅㄚ", lesson: 11, tip: "は ＋ ゛ → ba（かばん＝書包、おばあさん＝奶奶！）" },
    { char: "び", base: "ひ", mark: "゛", romaji: "bi", audio: "bi", row: "ば行", zhuyin: "ㄅㄧ", lesson: 11, tip: "ひ ＋ ゛ → bi（はなび＝煙火！）" },
    { char: "ぶ", base: "ふ", mark: "゛", romaji: "bu", audio: "bu", row: "ば行", zhuyin: "ㄅㄨ", lesson: 11, tip: "ふ ＋ ゛ → bu（ぶどう＝葡萄！）" },
    { char: "べ", base: "へ", mark: "゛", romaji: "be", audio: "be", row: "ば行", zhuyin: "ㄅㄝ", lesson: 11, tip: "へ ＋ ゛ → be（たべる＝吃！）" },
    { char: "ぼ", base: "ほ", mark: "゛", romaji: "bo", audio: "bo", row: "ば行", zhuyin: "ㄅㄛ", lesson: 11, tip: "ほ ＋ ゛ → bo（ぼうし＝帽子！）" },

    { char: "ぱ", base: "は", mark: "゜", romaji: "pa", audio: "pa", row: "ぱ行", zhuyin: "ㄆㄚ", lesson: 11, tip: "は 加上可愛小圓圈半濁音「゜」→ 輕快彈跳的 pa（ぱんだ＝熊貓！）" },
    { char: "ぴ", base: "ひ", mark: "゜", romaji: "pi", audio: "pi", row: "ぱ行", zhuyin: "ㄆㄧ", lesson: 11, tip: "ひ ＋ ゜ → pi（えんぴつ＝鉛筆！）" },
    { char: "ぷ", base: "ふ", mark: "゜", romaji: "pu", audio: "pu", row: "ぱ行", zhuyin: "ㄆㄨ", lesson: 11, tip: "ふ ＋ ゜ → pu（てんぷら＝天婦羅！）" },
    { char: "ぺ", base: "へ", mark: "゜", romaji: "pe", audio: "pe", row: "ぱ行", zhuyin: "ㄆㄝ", lesson: 11, tip: "へ ＋ ゜ → pe（ぺこぺこ＝肚子餓咕嚕咕嚕！）" },
    { char: "ぽ", base: "ほ", mark: "゜", romaji: "po", audio: "po", row: "ぱ行", zhuyin: "ㄆㄛ", lesson: 11, tip: "ほ ＋ ゜ → po（さんぽ＝散步！）" }
  ];

  // 33 Yōon (L12)
  const YOON_LIST = [
    { char: "きゃ", romaji: "kya", audio: "kya", zhuyin: "ㄎㄧㄚ", base: "き", small: "ゃ", lesson: 12 },
    { char: "きゅ", romaji: "kyu", audio: "kyu", zhuyin: "ㄎㄧㄨ", base: "き", small: "ゅ", lesson: 12 },
    { char: "きょ", romaji: "kyo", audio: "kyo", zhuyin: "ㄎㄧㄛ", base: "き", small: "ょ", lesson: 12 },
    { char: "しゃ", romaji: "sha", audio: "sha", zhuyin: "ㄒㄧㄚ", base: "し", small: "ゃ", lesson: 12 },
    { char: "しゅ", romaji: "shu", audio: "shu", zhuyin: "ㄒㄧㄨ", base: "し", small: "ゅ", lesson: 12 },
    { char: "しょ", romaji: "sho", audio: "sho", zhuyin: "ㄒㄧㄛ", base: "し", small: "ょ", lesson: 12 },
    { char: "ちゃ", romaji: "cha", audio: "cha", zhuyin: "ㄑㄧㄚ", base: "ち", small: "ゃ", lesson: 12 },
    { char: "ちゅ", romaji: "chu", audio: "chu", zhuyin: "ㄑㄧㄨ", base: "ち", small: "ゅ", lesson: 12 },
    { char: "ちょ", romaji: "cho", audio: "cho", zhuyin: "ㄑㄧㄛ", base: "ち", small: "ょ", lesson: 12 },
    { char: "にゃ", romaji: "nya", audio: "nya", zhuyin: "ㄋㄧㄚ", base: "に", small: "ゃ", lesson: 12 },
    { char: "にゅ", romaji: "nyu", audio: "nyu", zhuyin: "ㄋㄧㄨ", base: "に", small: "ゅ", lesson: 12 },
    { char: "にょ", romaji: "nyo", audio: "nyo", zhuyin: "ㄋㄧㄛ", base: "に", small: "ょ", lesson: 12 },
    { char: "ひゃ", romaji: "hya", audio: "hya", zhuyin: "ㄏㄧㄚ", base: "ひ", small: "ゃ", lesson: 12 },
    { char: "ひゅ", romaji: "hyu", audio: "hyu", zhuyin: "ㄏㄧㄨ", base: "ひ", small: "ゅ", lesson: 12 },
    { char: "ひょ", romaji: "hyo", audio: "hyo", zhuyin: "ㄏㄧㄛ", base: "ひ", small: "ょ", lesson: 12 },
    { char: "みゃ", romaji: "mya", audio: "mya", zhuyin: "ㄇㄧㄚ", base: "み", small: "ゃ", lesson: 12 },
    { char: "みゅ", romaji: "myu", audio: "myu", zhuyin: "ㄇㄧㄨ", base: "み", small: "ゅ", lesson: 12 },
    { char: "みょ", romaji: "myo", audio: "myo", zhuyin: "ㄇㄧㄛ", base: "み", small: "ょ", lesson: 12 },
    { char: "りゃ", romaji: "rya", audio: "rya", zhuyin: "ㄌㄧㄚ", base: "り", small: "ゃ", lesson: 12 },
    { char: "りゅ", romaji: "ryu", audio: "ryu", zhuyin: "ㄌㄧㄨ", base: "り", small: "ゅ", lesson: 12 },
    { char: "りょ", romaji: "ryo", audio: "ryo", zhuyin: "ㄌㄧㄛ", base: "り", small: "ょ", lesson: 12 },
    { char: "ぎゃ", romaji: "gya", audio: "gya", zhuyin: "ㄍㄧㄚ", base: "ぎ", small: "ゃ", lesson: 12 },
    { char: "ぎゅ", romaji: "gyu", audio: "gyu", zhuyin: "ㄍㄧㄨ", base: "ぎ", small: "ゅ", lesson: 12 },
    { char: "ぎょ", romaji: "gyo", audio: "gyo", zhuyin: "ㄍㄧㄛ", base: "ぎ", small: "ょ", lesson: 12 },
    { char: "じゃ", romaji: "ja", audio: "ja", zhuyin: "ㄐㄧㄚ", base: "じ", small: "ゃ", lesson: 12 },
    { char: "じゅ", romaji: "ju", audio: "ju", zhuyin: "ㄐㄧㄨ", base: "じ", small: "ゅ", lesson: 12 },
    { char: "じょ", romaji: "jo", audio: "jo", zhuyin: "ㄐㄧㄛ", base: "じ", small: "ょ", lesson: 12 },
    { char: "びゃ", romaji: "bya", audio: "bya", zhuyin: "ㄅㄧㄚ", base: "び", small: "ゃ", lesson: 12 },
    { char: "びゅ", romaji: "byu", audio: "byu", zhuyin: "ㄅㄧㄨ", base: "び", small: "ゅ", lesson: 12 },
    { char: "びょ", romaji: "byo", audio: "byo", zhuyin: "ㄅㄧㄛ", base: "び", small: "ょ", lesson: 12 },
    { char: "ぴゃ", romaji: "pya", audio: "pya", zhuyin: "ㄆㄧㄚ", base: "ぴ", small: "ゃ", lesson: 12 },
    { char: "ぴゅ", romaji: "pyu", audio: "pyu", zhuyin: "ㄆㄧㄨ", base: "ぴ", small: "ゅ", lesson: 12 },
    { char: "ぴょ", romaji: "pyo", audio: "pyo", zhuyin: "ㄆㄧㄛ", base: "ぴ", small: "ょ", lesson: 12 }
  ];

  // Curated Confusable Kana Pairs (易混淆假名大魔王對決)
  const CONFUSABLE_PAIRS = [
    { id: "a_o", pair: ["あ", "お"], minLesson: 1, title: "圓圓雙胞胎", tip: "「あ（安）」中間豎筆上下貫穿、沒小點；「お（於）」右上角多一顆飄浮小點點！" },
    { id: "ki_sa", pair: ["き", "さ"], minLesson: 3, title: "一橫 vs 兩橫", tip: "「き（幾）」有兩條橫線（像雙齒鑰匙）；「さ（左）」只有一條橫線！" },
    { id: "sa_chi", pair: ["さ", "ち"], minLesson: 4, title: "左右反方向", tip: "「さ」朝左開口笑，「ち」朝右開口（像數字 5）！" },
    { id: "i_ko", pair: ["い", "こ"], minLesson: 2, title: "直排 vs 橫排", tip: "「い（以）」是左右兩條直游的小魚；「こ（己）」是上下兩條橫游的小魚！" },
    { id: "ta_na", pair: ["た", "な"], minLesson: 5, title: "左上都有「十」", tip: "「た（太）」右邊簡簡單單像小「こ」；「な（奈）」右下角多了一點加打結小尾巴！" },
    { id: "ko_ni", pair: ["こ", "に"], minLesson: 5, title: "多一豎變「仁」", tip: "「に（仁）」比「こ」左邊多了一個人字旁豎線，右邊就是「二」！" },
    { id: "ha_ho", pair: ["は", "ほ"], minLesson: 7, title: "帽子決定身分", tip: "「は（波）」右邊只有一橫；「ほ（保）」戴了帽子有兩條橫線！" },
    { id: "ha_ni", pair: ["は", "に"], minLesson: 7, title: "有沒有打結", tip: "「に（仁）」右邊是上下兩橫；「は（波）」右邊一橫往下打結！" },
    { id: "ho_ma", pair: ["ほ", "ま"], minLesson: 8, title: "左邊有沒有豎線", tip: "「ほ（保）」左邊有一豎（人字旁）；「ま（末）」沒左豎且中間一豎會穿出頭頂！" },
    { id: "nu_me", pair: ["ぬ", "め"], minLesson: 8, title: "史上最像雙胞胎！", tip: "「ぬ（奴）」尾巴多捲一個小蝴蝶結（拉麵 Noodles）；「め（女）」乾乾淨淨沒打結！" },
    { id: "a_me", pair: ["あ", "め"], minLesson: 8, title: "頭頂有沒有一橫", tip: "「あ（安）」頭頂多了一條橫帽簷；「め（女）」只有兩筆斜交繞圓！" },
    { id: "chi_ra", pair: ["ち", "ら"], minLesson: 9, title: "一橫 vs 一點", tip: "「ち（知）」上方是一條長橫線；「ら（良）」頭頂是一短斜點！" },
    { id: "i_ri", pair: ["い", "り"], minLesson: 9, title: "左長 vs 右長", tip: "「い（以）」左長右短像小魚；「り（利）」左短右長向下彎像立刀旁「刂」！" },
    { id: "ru_ro", pair: ["る", "ろ"], minLesson: 9, title: "有沒有抱紅寶石", tip: "「る（留）」底下捲個圓圈抱住寶石；「ろ（呂）」底下空空沒打圈！" },
    { id: "ne_re", pair: ["ね", "れ"], minLesson: 9, title: "貓咪捲尾 vs 往外踢", tip: "「ね（ねこ貓）」尾巴往內捲成小圓結；「れ（禮）」尾巴帥氣往外翹起來！" },
    { id: "re_wa", pair: ["れ", "わ"], minLesson: 10, title: "往外踢 vs 圓肚子", tip: "「れ」右下往外踢出去；「わ（和）」右邊圓圓胖胖往內收！" },
    { id: "ne_wa", pair: ["ね", "わ"], minLesson: 10, title: "三胞胎終極考驗", tip: "「ね」尾巴往內打個小結，「わ」直接圓弧內收不打結！" },
    { id: "u_tsu", pair: ["う", "つ"], minLesson: 4, title: "頭上那一點", tip: "「う（宇）」頭頂多了一顆屋頂小點；「つ（川）」只有一道俐落的大海浪弧線！" }
  ];

  const KANA_MAP = {};
  SEION_LIST.forEach(k => { KANA_MAP[k.char] = Object.assign({ category: "seion" }, k); });
  DAKUTEN_LIST.forEach(k => { KANA_MAP[k.char] = Object.assign({ category: k.mark === "゜" ? "handakuten" : "dakuten" }, k); });
  YOON_LIST.forEach(k => { KANA_MAP[k.char] = Object.assign({ category: "yoon" }, k); });

  // Build cumulative learned kana set per lesson (1..13)
  const LESSON_NEW_KANA = {
    1: ["あ","い","う","え","お"],
    2: ["か","き","く","け","こ"],
    3: ["さ","し","す","せ","そ"],
    4: ["た","ち","つ","て","と"],
    5: ["な","に","ぬ","ね","の"],
    6: [], // Review lesson 1 (あ〜な行)
    7: ["は","ひ","ふ","へ","ほ"],
    8: ["ま","み","む","め","も"],
    9: ["や","ゆ","よ","ら","り","る","れ","ろ"],
    10: ["わ","を","ん"],
    11: DAKUTEN_LIST.map(k => k.char),
    12: ["っ","ゃ","ゅ","ょ"].concat(YOON_LIST.map(k => k.char)),
    13: [] // Full Hiragana graduation storybook
  };

  function getCumulativeKanaUpTo(lessonId) {
    const set = new Set();
    for (let i = 1; i <= lessonId; i++) {
      (LESSON_NEW_KANA[i] || []).forEach(c => set.add(c));
    }
    return set;
  }

  window.KANA_MASTER = {
    seion: SEION_LIST,
    dakuten: DAKUTEN_LIST,
    yoon: YOON_LIST,
    map: KANA_MAP,
    confusables: CONFUSABLE_PAIRS,
    lessonNewKana: LESSON_NEW_KANA,
    getCumulativeKanaUpTo: getCumulativeKanaUpTo
  };
})();
