/* ==========================================================================
   國小一年級上學期 數學（康軒版）題庫與原卷清冊 (data.js)
   由 math_data/build_math_g1.py 自動彙整產出，請勿手動編輯
   ========================================================================== */
const MATH_UNITS = [
  {
    "id": "U6",
    "num": 6,
    "title": "30 以內的數",
    "subtitle": "數到 30・10 個一圈・多畫少補・排第幾個",
    "badge": "數數達人",
    "color": "#3a735b",
    "icon": "🔢"
  },
  {
    "id": "U7",
    "num": 7,
    "title": "10 以內的加法",
    "subtitle": "合起來是多少・0 的加法・算式配對",
    "badge": "加法小將",
    "color": "#2563eb",
    "icon": "➕"
  },
  {
    "id": "U8",
    "num": 8,
    "title": "10 以內的減法",
    "subtitle": "剩下多少・一對一比多比少・大數減小數",
    "badge": "減法神探",
    "color": "#d97706",
    "icon": "➖"
  },
  {
    "id": "U9",
    "num": 9,
    "title": "幾點鐘",
    "subtitle": "整點與半點・剛過與快到・抓出壞時鐘",
    "badge": "時間管家",
    "color": "#0284c7",
    "icon": "🕒"
  },
  {
    "id": "U0",
    "num": 0,
    "title": "期中綜合＆形體前測",
    "subtitle": "比長短高矮・10 的分與合・方盒圓罐球",
    "badge": "暖身全能",
    "color": "#7c3aed",
    "icon": "🧱"
  }
];

const MISCONCEPTIONS = {
  "M1_DIR_ORD": {
    "id": "M1_DIR_ORD",
    "title": "左右方向與第幾個搞混",
    "why": "容易漏看「從左邊／右邊數」，或把「第 4 個（只有 1 個）」跟「共 4 個（全部）」混在一起。",
    "tip": "先用手指圈出「從哪邊數」！看到「第」字只有 1 個，沒有「第」才是全部。"
  },
  "M2_CMP_SIGN": {
    "id": "M2_CMP_SIGN",
    "title": "比多比少寫成加法或反減",
    "why": "看到「多幾個」就反射用加法，或照題目唸的順序錯寫成小數減大數（例如 2 - 7）。",
    "tip": "比誰多、比誰少，上下排隊配對看差幾個，算式永遠是「大數減小數」！"
  },
  "M3_HALF_CLOCK": {
    "id": "M3_HALF_CLOCK",
    "title": "半點短針看成下一個數字",
    "why": "長針指 6、短針在 3 和 4 中間時，很容易誤認成較大的 4 點半（尤其 12 點半最常看成 1 點半）。",
    "tip": "短針還沒踩到下一個數字，就像還沒過生日，要讀還沒超過、較小的那個數字！"
  },
  "M4_COUNT_SKIP": {
    "id": "M4_COUNT_SKIP",
    "title": "數數漏數或跨十倒數卡住",
    "why": "點算圖片容易跳著數或重複數，從 21 倒數時常忘記下一個是 20、19。",
    "tip": "點一個畫一個記號；10 個圈成一大包，倒數記住「21 → 20 → 19」的轉彎！"
  },
  "M5_ZERO_INFO": {
    "id": "M5_ZERO_INFO",
    "title": "題幹沒看完或 0／多餘條件失誤",
    "why": "沒發現「沒有＝0」，或被題目裡第 3 種沒問到的物品數字干擾亂算。",
    "tip": "先圈出題目最後在問誰！「沒有」就是 0，沒問到的東西用筆輕輕劃掉。"
  },
  "M6_SHAPE_LOGIC": {
    "id": "M6_SHAPE_LOGIC",
    "title": "形體滾疊性質與時序推理錯誤",
    "why": "以為圓罐不能疊、或分不清「剛過幾點」與「快到幾點」的指針位置。",
    "tip": "圓罐站著有平平的圓能疊、躺著彎彎的能滾；長針剛過 12 是剛過，快碰到 12 是快到！"
  }
};

const EXAM_RAW_PAPERS = [
  {
    "id": "114_taozijiao",
    "year": "114上",
    "city": "新北市",
    "school": "桃子腳國小",
    "title": "114上 新北市桃子腳國小",
    "questionFile": "114上_新北市_桃子腳國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "",
    "hasOfficialAnswer": false,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/114_taozijiao_q_p1.png",
      "images/exams_raw/114_taozijiao_q_p2.png"
    ],
    "answerPages": [],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1sDPdBYX1RjSk0_jMGQgiJhEzLQwh0Y5j&export=download&confirm=t"
  },
  {
    "id": "114_zhongxiao",
    "year": "114上",
    "city": "高雄市",
    "school": "忠孝國小",
    "title": "114上 高雄市忠孝國小",
    "questionFile": "114上_高雄市_忠孝國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "",
    "hasOfficialAnswer": false,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/114_zhongxiao_q_p1.png",
      "images/exams_raw/114_zhongxiao_q_p2.png"
    ],
    "answerPages": [],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1Eeo-kBilYpYSI6hlsmpwWALglwBeeoOG&export=download&confirm=t"
  },
  {
    "id": "113_yongan",
    "year": "113上",
    "city": "高雄市",
    "school": "永安國小",
    "title": "113上 高雄市永安國小",
    "questionFile": "113上_高雄市_永安國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "",
    "hasOfficialAnswer": false,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/113_yongan_q_p1.png",
      "images/exams_raw/113_yongan_q_p2.png",
      "images/exams_raw/113_yongan_q_p3.png"
    ],
    "answerPages": [],
    "errataNote": "",
    "sourceUrl": "https://www.yap.kh.edu.tw/upload/33/104_44061/113上一年級數學期末評量試卷.docx.pdf"
  },
  {
    "id": "113_shihu",
    "year": "113上",
    "city": "高雄市",
    "school": "獅湖國小",
    "title": "113上 高雄市獅湖國小",
    "questionFile": "113上_高雄市_獅湖國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "",
    "hasOfficialAnswer": false,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/113_shihu_q_p1.png",
      "images/exams_raw/113_shihu_q_p2.png",
      "images/exams_raw/113_shihu_q_p3.png",
      "images/exams_raw/113_shihu_q_p4.png"
    ],
    "answerPages": [],
    "errataNote": "",
    "sourceUrl": "https://affairs.kh.edu.tw/sites/1613/upload_file/76/113-1-1年級期末數學.pdf"
  },
  {
    "id": "112_taozijiao",
    "year": "112上",
    "city": "新北市",
    "school": "桃子腳國小",
    "title": "112上 新北市桃子腳國小",
    "questionFile": "112上_新北市_桃子腳國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "112上_新北市_桃子腳國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": true,
    "orientation": "landscape",
    "questionPages": [
      "images/exams_raw/112_taozijiao_q_p1.png",
      "images/exams_raw/112_taozijiao_q_p2.png"
    ],
    "answerPages": [
      "images/exams_raw/112_taozijiao_a_p1.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1yGvOkZyTLiJElu8R01ahzJ5JogKTR7US&export=download&confirm=t"
  },
  {
    "id": "112_shengli",
    "year": "112上",
    "city": "臺南市",
    "school": "勝利國小",
    "title": "112上 臺南市勝利國小",
    "questionFile": "112上_臺南市_勝利國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "112上_臺南市_勝利國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/112_shengli_q_p1.png",
      "images/exams_raw/112_shengli_q_p2.png"
    ],
    "answerPages": [
      "images/exams_raw/112_shengli_a_p1.png",
      "images/exams_raw/112_shengli_a_p2.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1U2wc63WJPAOMbcMN-WaJ_jXwaggBGDfg&export=download&confirm=t"
  },
  {
    "id": "111_anhe",
    "year": "111上",
    "city": "新北市",
    "school": "安和國小",
    "title": "111上 新北市安和國小",
    "questionFile": "111上_新北市_安和國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "111上_新北市_安和國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/111_anhe_q_p1.png",
      "images/exams_raw/111_anhe_q_p2.png",
      "images/exams_raw/111_anhe_q_p3.png"
    ],
    "answerPages": [
      "images/exams_raw/111_anhe_a_p1.png",
      "images/exams_raw/111_anhe_a_p2.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1wmJ0qzkW-erRCLqbp4PE1L_BCd9N6DCw&export=download&confirm=t"
  },
  {
    "id": "114_mingyi",
    "year": "114上",
    "city": "花蓮縣",
    "school": "明義國小",
    "title": "114上 花蓮縣明義國小",
    "questionFile": "114上_花蓮縣_明義國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "",
    "hasOfficialAnswer": false,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/114_mingyi_q_p1.png",
      "images/exams_raw/114_mingyi_q_p2.png"
    ],
    "answerPages": [],
    "errataNote": "原卷 PDF 文字層疑似殘留舊題庫誤植（第2/3題括號與素養題算式區），本站互動正解經獨立演算與雙檢校正。",
    "sourceUrl": "https://www.myps.hlc.edu.tw/modules/tad_uploader/index.php?op=dlfile&cfsn=8088&cat_sn=889&fn=114一上數學期末評量.pdf"
  },
  {
    "id": "108_houde",
    "year": "108上",
    "city": "新北市",
    "school": "厚德國小",
    "title": "108上 新北市厚德國小",
    "questionFile": "108上_新北市_厚德國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "108上_新北市_厚德國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/108_houde_q_p1.png",
      "images/exams_raw/108_houde_q_p2.png"
    ],
    "answerPages": [
      "images/exams_raw/108_houde_a_p1.png",
      "images/exams_raw/108_houde_a_p2.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1k6LXboXactFpL1VaoYoaP5rruW1y2D_n&export=download&confirm=t"
  },
  {
    "id": "112_guangxing",
    "year": "112上",
    "city": "彰化縣",
    "school": "廣興國小",
    "title": "112上 彰化縣廣興國小",
    "questionFile": "112上_彰化縣_廣興國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "112上_彰化縣_廣興國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/112_guangxing_q_p1.png",
      "images/exams_raw/112_guangxing_q_p2.png",
      "images/exams_raw/112_guangxing_q_p3.png",
      "images/exams_raw/112_guangxing_q_p4.png"
    ],
    "answerPages": [
      "images/exams_raw/112_guangxing_a_p1.png",
      "images/exams_raw/112_guangxing_a_p2.png",
      "images/exams_raw/112_guangxing_a_p3.png",
      "images/exams_raw/112_guangxing_a_p4.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1JzmRhFEl46hiL6ID-2supDSHZZRBLj0B&export=download&confirm=t"
  },
  {
    "id": "110_guangxing",
    "year": "110上",
    "city": "彰化縣",
    "school": "廣興國小",
    "title": "110上 彰化縣廣興國小",
    "questionFile": "110上_彰化縣_廣興國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "110上_彰化縣_廣興國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/110_guangxing_q_p1.png",
      "images/exams_raw/110_guangxing_q_p2.png",
      "images/exams_raw/110_guangxing_q_p3.png",
      "images/exams_raw/110_guangxing_q_p4.png"
    ],
    "answerPages": [
      "images/exams_raw/110_guangxing_a_p1.png",
      "images/exams_raw/110_guangxing_a_p2.png",
      "images/exams_raw/110_guangxing_a_p3.png",
      "images/exams_raw/110_guangxing_a_p4.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1yOWoWVQyDacvEcHta8aA1Eu1o_NoXukK&export=download&confirm=t"
  },
  {
    "id": "110_xinsheng",
    "year": "110上",
    "city": "臺東縣",
    "school": "新生國小",
    "title": "110上 臺東縣新生國小",
    "questionFile": "110上_臺東縣_新生國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "110上_臺東縣_新生國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/110_xinsheng_q_p1.png",
      "images/exams_raw/110_xinsheng_q_p2.png"
    ],
    "answerPages": [
      "images/exams_raw/110_xinsheng_a_p1.png",
      "images/exams_raw/110_xinsheng_a_p2.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1YuETSDb7BTKU-2-fggSTmNnZHyf4SPDT&export=download&confirm=t"
  },
  {
    "id": "108_guoxing",
    "year": "108上",
    "city": "南投縣",
    "school": "國姓國小",
    "title": "108上 南投縣國姓國小",
    "questionFile": "108上_南投縣_國姓國小_數學_康軒_期末2_題目.pdf",
    "answerFile": "108上_南投縣_國姓國小_數學_康軒_期末2_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": false,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/108_guoxing_q_p1.png",
      "images/exams_raw/108_guoxing_q_p2.png",
      "images/exams_raw/108_guoxing_q_p3.png",
      "images/exams_raw/108_guoxing_q_p4.png"
    ],
    "answerPages": [
      "images/exams_raw/108_guoxing_a_p1.png",
      "images/exams_raw/108_guoxing_a_p2.png",
      "images/exams_raw/108_guoxing_a_p3.png",
      "images/exams_raw/108_guoxing_a_p4.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=12srOETKpuN5XqvHR2KJG-lJC7TYoU1Vh&export=download&confirm=t"
  },
  {
    "id": "108_hesheng",
    "year": "108上",
    "city": "屏東縣",
    "school": "鶴聲國小",
    "title": "108上 屏東縣鶴聲國小",
    "questionFile": "108上_屏東縣_鶴聲國小_數學_康軒_期末3_題目.pdf",
    "answerFile": "108上_屏東縣_鶴聲國小_數學_康軒_期末3_解答.pdf",
    "hasOfficialAnswer": true,
    "isScanned": true,
    "orientation": "portrait",
    "questionPages": [
      "images/exams_raw/108_hesheng_q_p1.png",
      "images/exams_raw/108_hesheng_q_p2.png"
    ],
    "answerPages": [
      "images/exams_raw/108_hesheng_a_p1.png",
      "images/exams_raw/108_hesheng_a_p2.png"
    ],
    "errataNote": "",
    "sourceUrl": "https://drive.usercontent.google.com/download?id=1XCbJxTwfYqtaAL2wxXsIIbF8N_UiyGuk&export=download&confirm=t"
  }
];

const QUESTION_BANK = [
  {
    "id": "U0-PRE.ZRO-S1-01",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "盤子裡本來有 4 顆葡萄，小傑全部吃光光了，現在盤子裡還剩幾顆葡萄？",
    "keywordsHighlight": [
      "全部吃光光",
      "還剩幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 4,
        "take": 4
      }
    ],
    "options": [
      "0 顆",
      "1 顆",
      "4 顆"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 4,
      "b": 4,
      "expected": 0
    },
    "steps3": [
      "① 「全部吃光光」就是 4 顆都拿走了，盤子變空空的。",
      "② 什麼都沒有，在數學裡要用「0」來表示。",
      "③ 4 － 4 ＝ 0，還剩下 0 顆葡萄。"
    ],
    "parentTip": "請孩子用手指比出 4，再全部收起來變成拳頭，體驗「沒有就是 0」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S1-02",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "下面哪一種線畫出來是「直直的線（直線）」？",
    "keywordsHighlight": [
      "直直的線",
      "直線"
    ],
    "visuals": [],
    "options": [
      "📏 靠著尺的邊邊畫出的線",
      "🐍 扭來扭去的蛇形線",
      "🌀 捲成一圈一圈的蚊香線"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 直線從頭到尾都直直的，不會轉彎也不會彎曲。",
      "② 蛇形線和蚊香線都有彎彎曲曲的弧度，叫做曲線。",
      "③ 只有靠著直尺邊緣畫出來的線才是直線喔！"
    ],
    "parentTip": "可以拿一支鉛筆或尺，讓孩子摸摸看直直的邊緣，和彎曲的毛線做對比。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.ORD-S2-03",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "玩具櫃共有 4 層，小熊玩偶放在「從上面數下來第 2 層」，那麼從下面數上去會是第幾層？",
    "keywordsHighlight": [
      "共有 4 層",
      "從上面數下來第 2 層",
      "從下面數上去"
    ],
    "visuals": [],
    "options": [
      "第 2 層",
      "第 3 層",
      "第 4 層"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先畫 4 條橫線代表櫃子的 4 層，最上面是「從上第 1 層」。",
      "② 小熊在「從上面數下來第 2 層」，也就是倒數第 2 高的那一層。",
      "③ 接著改從最底下第 1 層往上數：1、2、3，小熊在從下面數上去第 3 層！"
    ],
    "parentTip": "鼓勵孩子用手指從上往下比 1、2，固定位置後再改從最下面往上數 1、2、3。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S1-04",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "下面哪一種立體形體全身彎彎滑滑的，「只能滾動、沒辦法往上堆疊」？",
    "keywordsHighlight": [
      "只能滾動",
      "沒辦法往上堆疊"
    ],
    "visuals": [],
    "options": [
      "📦 方盒（正方體）",
      "🥫 圓罐（圓柱）",
      "⚽ 球（球體）"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 方盒有平平的面，可以堆高高，但不會滾動。",
      "② 圓罐上下有平平的圓面可以堆疊，躺下來也能滾動。",
      "③ 球全身都是彎彎的面，沒有平平的面，所以只能滾、沒辦法疊！"
    ],
    "parentTip": "讓孩子回憶實際堆積木與玩球的經驗：球疊上去馬上就會滾下來。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S2-05",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "把印章印在白紙上，下面哪一種平面圖形有「3 個尖尖的角、3 條直直的邊」？",
    "keywordsHighlight": [
      "3 個尖尖的角",
      "3 條直直的邊"
    ],
    "visuals": [],
    "options": [
      "🔺 三角形",
      "🟦 正方形",
      "🟢 圓形"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 正方形有 4 個角和 4 條直直的邊，不符合。",
      "② 圓形邊緣彎彎的，沒有尖尖的角。",
      "③ 三角形剛好有 3 個角和 3 條直邊，答對了！"
    ],
    "parentTip": "請孩子用手指沿著圖形的邊數一數「1、2、3 條邊」，再點點看有幾個尖角。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S2-06",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "下面哪些東西像「圓罐」一樣，「站著能平平疊起來，躺著又可以滾動」？（請點選全部符合的）",
    "keywordsHighlight": [
      "站著能平平疊起來",
      "躺著又可以滾動"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "可樂鐵罐",
        "emoji": "🥫"
      },
      {
        "id": "b",
        "label": "籃球",
        "emoji": "🏀"
      },
      {
        "id": "c",
        "label": "方方衛生紙盒",
        "emoji": "📦"
      },
      {
        "id": "d",
        "label": "捲筒衛生紙",
        "emoji": "🧻"
      }
    ],
    "answer": [
      "a",
      "d"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 籃球只能滾不能疊；方方衛生紙盒只能疊不能滾。",
      "② 可樂鐵罐和捲筒衛生紙都是「圓罐」形狀。",
      "③ 它們上下都有平平的圓面可以疊，側面彎彎的能滾動！"
    ],
    "parentTip": "家裡找一個罐頭或捲筒紙巾，讓孩子實際站著疊看看、躺著推看看。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S1-07",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "tap_select",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "4 隻小動物腳底都站在同一條平平的地上，請點選「最高」的小動物。",
    "keywordsHighlight": [
      "同一條平平的地上",
      "最高"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "小花貓",
        "emoji": "🐱"
      },
      {
        "id": "b",
        "label": "大象",
        "emoji": "🐘"
      },
      {
        "id": "c",
        "label": "長頸鹿",
        "emoji": "🦒"
      },
      {
        "id": "d",
        "label": "小兔子",
        "emoji": "🐰"
      }
    ],
    "answer": "c",
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 大家都站在同一條平平的地面上，起點已經對齊了。",
      "② 看看誰的頭頂伸得最高：小兔子和小貓矮矮的，大象中等。",
      "③ 長頸鹿有長長的脖子，是裡面最高的！"
    ],
    "parentTip": "提醒孩子比高矮時，兩隻腳一定要站在同一塊平地上才公平。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SPL-S1-08",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "十格板裡已經放了 4 顆球，還要再放幾顆才能剛好湊成 10 顆？請用積木拼出加法算式。",
    "keywordsHighlight": [
      "已經放了 4 顆",
      "湊成 10 顆",
      "加法算式"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 4,
        "caption": "格子裡已經有 4 顆，數一數空著的格子有幾格？"
      }
    ],
    "answer": "4+6=10",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 6,
      "expected": 10
    },
    "steps3": [
      "① 十格板總共有 10 格，上面已經放了 4 顆球。",
      "② 數數看還剩下幾格空白：1、2、3、4、5、6，還有 6 格！",
      "③ 所以 4 ＋ 6 ＝ 10，還要再放 6 顆。"
    ],
    "parentTip": "十格板能幫孩子一眼看出「滿一排是 5，缺 1 格就是 4，底下那排 5 再加 1 等於 6」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SPL-S2-09",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "10 塊餅乾要分成兩盤，左盤放了 3 塊，右盤要放幾塊？請拼出「10 減 3」的減法算式。",
    "keywordsHighlight": [
      "10 塊餅乾",
      "左盤放了 3 塊",
      "減法算式"
    ],
    "visuals": [],
    "answer": "10-3=7",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 3,
      "expected": 7
    },
    "steps3": [
      "① 全部有 10 塊餅乾，先分走 3 塊到左盤。",
      "② 伸出 10 根手指頭，彎下 3 根，還立著 7 根。",
      "③ 算式寫成 10 － 3 ＝ 7，右盤要放 7 塊。"
    ],
    "parentTip": "用雙手 10 根手指練習「10 可以分成 3 和 7」，幫助熟記 10 的分解。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S1-10",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "動手連連看！把左邊的立體形體名稱，連到右邊長得一樣的生活物品。",
    "keywordsHighlight": [
      "連連看",
      "立體形體"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "📦 方盒（平平的面）"
        },
        {
          "id": "l2",
          "label": "🥫 圓罐（圓圓又可疊）"
        },
        {
          "id": "l3",
          "label": "⚽ 球（圓滾滾）"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "玻璃彈珠"
        },
        {
          "id": "r2",
          "label": "正方體積木"
        },
        {
          "id": "r3",
          "label": "圓圓的筆筒"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 方盒全都是平平的面 ➔ 配對「正方體積木」。",
      "② 圓罐上下平平、側面彎彎 ➔ 配對「圓圓的筆筒」。",
      "③ 球全身都是彎彎的曲面 ➔ 配對「玻璃彈珠」。"
    ],
    "parentTip": "請孩子在客廳找出這三種形狀的真實物品，摸摸看它們的面有什麼不同。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SPL-S2-11",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "湊 10 好朋友連連看！把左邊和右邊「合起來剛好是 10」的數字連起來。",
    "keywordsHighlight": [
      "湊 10 好朋友",
      "合起來剛好是 10"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "2"
        },
        {
          "id": "l2",
          "label": "5"
        },
        {
          "id": "l3",
          "label": "9"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "1"
        },
        {
          "id": "r2",
          "label": "8"
        },
        {
          "id": "r3",
          "label": "5"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 2 要再補多少才到 10？2 ＋ 8 ＝ 10 ➔ 連到 8。",
      "② 5 再加一個 5 剛好是 10 ➔ 5 連到 5。",
      "③ 9 再多 1 就是 10 ➔ 9 連到 1。"
    ],
    "parentTip": "玩「我出 2，你出 8」的拍手接龍遊戲，能讓孩子更快反應出 10 的好朋友。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S2-12",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "4 枝鉛筆起點都對齊了，請依照「從最短到最長」點選 1 → 2 → 3 → 4 排好順序。",
    "keywordsHighlight": [
      "從最短到最長"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "c",
        "label": "✏️ 8 格長的藍筆"
      },
      {
        "id": "a",
        "label": "✏️ 2 格長的黃筆"
      },
      {
        "id": "d",
        "label": "✏️ 10 格長的綠筆"
      },
      {
        "id": "b",
        "label": "✏️ 5 格長的紅筆"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先看題目要求「從最短到最長」，數字越小越短。",
      "② 最短的是 2 格黃筆（1），接著 5 格紅筆（2）。",
      "③ 再來是 8 格藍筆（3），最後最長的是 10 格綠筆（4）。"
    ],
    "parentTip": "提醒孩子確認方向是「短 ➔ 長」還是「長 ➔ 短」，才不會順序排反。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S3-13",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "在方格紙上比長短：紅彩帶從第 0 格畫到第 6 格（共 6 格）；藍彩帶從第 2 格畫到第 7 格（共 5 格）。哪一條彩帶比較長？",
    "keywordsHighlight": [
      "從第 0 格",
      "從第 2 格",
      "比較長"
    ],
    "visuals": [],
    "options": [
      "🔴 紅彩帶比較長（共 6 格）",
      "🔵 藍彩帶比較長（尾端到第 7 格）",
      "兩條一樣長"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 6
    },
    "steps3": [
      "① 小心陷阱！藍彩帶不是從 0 開始畫，兩條起點沒有對齊！",
      "② 不能只看尾端數字 7，要數數看各佔了幾格：紅彩帶 6 格，藍彩帶只有 5 格。",
      "③ 6 格比 5 格長，所以是紅彩帶比較長！"
    ],
    "parentTip": "段考最常考「起點沒對齊」！提醒孩子一定要先檢查兩條線是不是都從同一條線出發。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S3-14",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "桌上有兩條頭尾都對齊 5 格寬的毛線：甲毛線「拉得直直的」，乙毛線「中間彎彎繞成波浪狀」。如果把乙毛線也拉直，哪一條比較長？",
    "keywordsHighlight": [
      "拉得直直的",
      "彎彎繞成波浪狀",
      "拉直"
    ],
    "visuals": [],
    "options": [
      "甲毛線比較長",
      "乙毛線比較長",
      "兩條一樣長"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 雖然兩條毛線頭尾對齊一樣寬，但乙毛線中間有彎彎曲曲的。",
      "② 彎曲的毛線裡藏了多出來的長度，一拉直就會伸出去更多。",
      "③ 所以拉直以後，原本彎彎的乙毛線比較長！"
    ],
    "parentTip": "拿兩條鞋帶或毛線在桌上排給孩子看，一條拉直、一條擺成波浪，再拉直比給他看就秒懂！",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S4-15",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "桌上有三明治（4 格厚）、厚吐司（6 格厚）和薄餅乾（1 格厚）。小花貓把「最厚的」和「最薄的」都吃掉了，桌上還剩下哪一種點心？",
    "keywordsHighlight": [
      "最厚的",
      "最薄的",
      "還剩下"
    ],
    "visuals": [],
    "options": [
      "🥪 三明治",
      "🍞 厚吐司",
      "🍪 薄餅乾"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 先排厚薄：6 格（厚吐司）＞ 4 格（三明治）＞ 1 格（薄餅乾）。",
      "② 最厚的厚吐司（6 格）吃掉了，最薄的薄餅乾（1 格）也吃掉了。",
      "③ 剩下不高不矮、在中間的 🥪 三明治！"
    ],
    "parentTip": "先請孩子在心裡由厚到薄排好 1、2、3，再把頭尾兩個劃掉，就會剩下中間那一個。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.ZRO-S3-16",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "紅盒子裡有 5 顆糖果，藍盒子裡是「空的」，綠盒子裡有 4 顆糖果。請問「紅盒子和藍盒子」合起來共有幾顆糖果？",
    "keywordsHighlight": [
      "空的",
      "紅盒子和藍盒子",
      "合起來"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 0,
        "leftLabel": "紅盒",
        "rightLabel": "藍盒"
      }
    ],
    "options": [
      "5 顆",
      "9 顆",
      "4 顆"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 5,
      "b": 0,
      "expected": 5
    },
    "steps3": [
      "① 先圈出題目問誰：只問「紅盒子和藍盒子」，綠盒子不要看！",
      "② 藍盒子是「空的」，代表裡面有 0 顆糖果。",
      "③ 5 ＋ 0 ＝ 5，合起來還是 5 顆糖果。"
    ],
    "parentTip": "遇到給 3 種物品的題目，先用筆把「沒問到的綠盒子」輕輕劃掉，避免 5＋4 亂加。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.ORD-S4-17",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "一棟公寓從 1 樓往上數共有 6 層。小美家住在「從最上面數下來第 2 層」，也就是從 1 樓往上數的第幾樓？",
    "keywordsHighlight": [
      "共有 6 層",
      "從最上面數下來第 2 層",
      "從 1 樓往上數"
    ],
    "visuals": [],
    "options": [
      "2 樓",
      "4 樓",
      "5 樓"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 最高樓（第 6 樓）是「從上數下來第 1 層」。",
      "② 再往下一層就是「從上數下來第 2 層」，也就是 5 樓！",
      "③ 檢查一下：6 樓、5 樓，確實是從上面第 2 層，所以是 5 樓。"
    ],
    "parentTip": "很多孩子會直接回答 6 － 2 ＝ 4 樓！畫出 1～6 樓的小格子手指點數最不會錯。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S4-18",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "積木機器人身上貼了這些平面圖形：1 個圓形頭、1 個長方形身體、2 個正方形眼睛、3 個三角形零件，還有 2 條長方形手臂。它身上共有幾個「長方形」？",
    "keywordsHighlight": [
      "長方形身體",
      "正方形眼睛",
      "長方形手臂",
      "共有幾個"
    ],
    "visuals": [],
    "options": [
      "1 個",
      "3 個",
      "5 個"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 1,
      "b": 2,
      "expected": 3
    },
    "steps3": [
      "① 題目只問「長方形」，要小心不要把「正方形眼睛」算進去喔！",
      "② 找出長方形：1 個長方形身體 ＋ 2 條長方形手臂。",
      "③ 1 ＋ 2 ＝ 3，共有 3 個長方形。"
    ],
    "parentTip": "在一年級段考，正方形（四邊一樣長）和長方形（兩對邊長短不同）要分開點數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S3-19",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "整理玩具箱時，請點選所有「只能滾動、沒辦法平平疊起來」的東西！",
    "keywordsHighlight": [
      "只能滾動",
      "沒辦法平平疊起來"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "排球",
        "emoji": "🏐"
      },
      {
        "id": "b",
        "label": "正方形木塊",
        "emoji": "🟫"
      },
      {
        "id": "c",
        "label": "玻璃彈珠",
        "emoji": "🔮"
      },
      {
        "id": "d",
        "label": "洋芋片圓筒",
        "emoji": "🥫"
      }
    ],
    "answer": [
      "a",
      "c"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 正方形木塊有平平的面可以疊，不能滾。",
      "② 小心洋芋片圓筒（圓罐）！它站著可以一個疊一個，所以不要選它。",
      "③ 只有「排球」和「玻璃彈珠」是球形，只能滾不能疊！"
    ],
    "parentTip": "很多孩子會以為圓筒不能疊而誤選，提醒「圓罐站著時上下有平平的圓面」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.ORD-S3-20",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小動物排隊上校車（車頭在最左邊 🚌）：🚌 🐶 🐱 🐰 🐻 🐼 🦊。請問誰排在「🐻 的後面第 2 個」？",
    "keywordsHighlight": [
      "車頭在最左邊",
      "🐻 的後面第 2 個"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "小貓",
        "emoji": "🐱"
      },
      {
        "id": "b",
        "label": "兔子",
        "emoji": "🐰"
      },
      {
        "id": "c",
        "label": "熊貓",
        "emoji": "🐼"
      },
      {
        "id": "d",
        "label": "狐狸",
        "emoji": "🦊"
      }
    ],
    "answer": "d",
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 車頭在左邊，所以「前面」是往左邊，「後面」是往右邊！",
      "② 先找到 🐻，從 🐻 的後面（右邊）開始數，別算到 🐻 自己。",
      "③ 後面第 1 個是 🐼，後面第 2 個就是 🦊 狐狸！"
    ],
    "parentTip": "孩子常把「🐻 後面第 2 個」連 🐻 自己一起數成第 1 個，提醒從下一個才開始數 1、2。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S4-21",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "尋找「正方形」！請點選下面所有「4 個角方方正正，而且 4 條邊都一樣長」的物品。",
    "keywordsHighlight": [
      "正方形",
      "4 條邊都一樣長"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "四邊一樣長的小方巾",
        "emoji": "🟦"
      },
      {
        "id": "b",
        "label": "上下短、左右長的門板",
        "emoji": "🚪"
      },
      {
        "id": "c",
        "label": "三角飯糰",
        "emoji": "🍙"
      },
      {
        "id": "d",
        "label": "魔術方塊的單一面",
        "emoji": "🟨"
      }
    ],
    "answer": [
      "a",
      "d"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 門板雖然有 4 個角，但兩邊長、兩邊短，那是長方形。",
      "② 三角飯糰只有 3 條邊，是三角形。",
      "③ 只有「小方巾」和「魔術方塊的單一面」4 條邊一樣長，都是正方形！"
    ],
    "parentTip": "帶孩子比較「正方形」和「長方形」的差別：正方形四邊一樣長，長方形有長邊和短邊。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SPL-S4-22",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "魚缸裡要裝滿 10 條魚，現在已經有 4 條魚了，還要再放幾條才會剛好 10 條？請拼出「10 減去已有魚數」的減法算式。",
    "keywordsHighlight": [
      "裝滿 10 條",
      "已經有 4 條",
      "還要再放幾條"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 4,
        "caption": "已有 4 條魚，剩下的空格就是還要放的條數"
      }
    ],
    "answer": "10-4=6",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 4,
      "expected": 6
    },
    "steps3": [
      "① 小心陷阱！目標總共只要 10 條，不能寫成 10 ＋ 4 ＝ 14 喔！",
      "② 全部 10 條扣掉已經有的 4 條，剩下的就是還要再放的。",
      "③ 算式寫成 10 － 4 ＝ 6，還要再放 6 條。"
    ],
    "parentTip": "這題是經典段考陷阱：看到「共有 10」別反射就加起來，要先問「總數是不是已經固定是 10」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.SHP-S3-23",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "形體小偵探連連看！把左邊的滾疊本領，連到右邊正確的物品上。",
    "keywordsHighlight": [
      "滾疊本領"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "只能堆疊、不能滾動"
        },
        {
          "id": "l2",
          "label": "只能滾動、不能堆疊"
        },
        {
          "id": "l3",
          "label": "既能堆疊、又能滾動"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "🥫 鐵罐頭"
        },
        {
          "id": "r2",
          "label": "📦 方方積木盒"
        },
        {
          "id": "r3",
          "label": "⚽ 足球"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 「只能疊不能滾」的是全平面的 📦 方方積木盒。",
      "② 「只能滾不能疊」的是全身彎彎的 ⚽ 足球。",
      "③ 「既能疊又能滾」的是上下平、側面圓的 🥫 鐵罐頭！"
    ],
    "parentTip": "複習口訣：「方盒只能疊、球球只能滾、圓罐兩樣都會！」",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LEN-S3-24",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "order_sort",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "請注意看題目方向！把下面 4 本書依照「從最厚到最薄」點選 1 → 2 → 3 → 4 排好順序。",
    "keywordsHighlight": [
      "從最厚到最薄"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "c",
        "label": "📒 練習本（2 格厚）"
      },
      {
        "id": "a",
        "label": "📚 大百科全書（9 格厚）"
      },
      {
        "id": "d",
        "label": "📄 單張考卷（1 格厚）"
      },
      {
        "id": "b",
        "label": "📘 國語課本（5 格厚）"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 題目要「從最厚到最薄」，所以數字最大的要先選！",
      "② 最厚是 9 格大百科全書（1），接著 5 格國語課本（2）。",
      "③ 再來 2 格練習本（3），最薄是 1 格單張考卷（4）。"
    ],
    "parentTip": "很多孩子習慣從小排到大，答這類題目前先請他唸出「最厚 ➔ 最薄」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.ORD-S4-25",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "order_sort",
    "misconceptionId": "M1_DIR_ORD",
    "question": "水果櫃有 4 層：🍎 在第 1 層（最底層）、🍌 在「從上數第 1 層」、🍊 在 🍎 的上一層、🍓 在 🍌 的下一層。請由「1 樓最底層 ➔ 4 樓最頂層」排好順序！",
    "keywordsHighlight": [
      "從上數第 1 層",
      "1 樓最底層",
      "4 樓最頂層"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "b",
        "label": "🍌 香蕉"
      },
      {
        "id": "o",
        "label": "🍊 橘子"
      },
      {
        "id": "a",
        "label": "🍎 蘋果"
      },
      {
        "id": "s",
        "label": "🍓 草莓"
      }
    ],
    "answer": [
      "a",
      "o",
      "s",
      "b"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 🍎 在最底層 1 樓，🍊 在 🍎 上一層，所以 🍊 是 2 樓。",
      "② 🍌 在「從上數第 1 層」，也就是最頂層 4 樓！",
      "③ 🍓 在 🍌 下一層就是 3 樓。由下往上排：🍎 ➔ 🍊 ➔ 🍓 ➔ 🍌。"
    ],
    "parentTip": "教孩子在草稿紙畫出 4 層格子，把線索一個一個填進去，位置立刻清楚明瞭。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S4-26",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "【隱藏積木數數】用一樣大的方盒積木疊成 2 層：第 1 層（最下面）緊緊排了 3 個積木，第 2 層在左邊 2 個積木上面各疊 1 個。連被壓在下面的也算，共有幾個積木？",
    "keywordsHighlight": [
      "隱藏積木",
      "被壓在下面的也算",
      "共有幾個"
    ],
    "visuals": [],
    "options": [
      "3 個",
      "4 個",
      "5 個"
    ],
    "answer": 2,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 一層一層來數才不會漏掉被蓋住的積木！",
      "② 最下面第 1 層有 3 個，第 2 層上面有 2 個。",
      "③ 3 ＋ 2 ＝ 5，一共有 5 個積木！"
    ],
    "parentTip": "數堆疊積木的秘訣是「一層一層分開數」或「一柱一柱數」，千萬不要只數眼睛看得到的面。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S5-27",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "【隱藏積木城堡】用方盒積木疊一座 3 層階梯：最底層（第 1 層）放了 4 個積木，第 2 層疊了 2 個積木，最上面第 3 層疊了 1 個積木。整座城堡共有幾個積木？",
    "keywordsHighlight": [
      "第 1 層",
      "第 2 層",
      "第 3 層",
      "共有幾個"
    ],
    "visuals": [],
    "options": [
      "5 個",
      "6 個",
      "7 個"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 7
    },
    "steps3": [
      "① 把每一層壓著的積木都算進來：第 1 層有 4 個。",
      "② 第 2 層有 2 個，先算 4 ＋ 2 ＝ 6 個。",
      "③ 再加上最上面第 3 層的 1 個：6 ＋ 1 ＝ 7 個！"
    ],
    "parentTip": "可以用家裡的小積木或小方塊照題意排排看，讓孩子拿開上層確認底層有幾個。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S5-28",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "【移多補少】哥哥有 8 顆彈珠，弟弟有 4 顆彈珠。哥哥要給弟弟幾顆，兩個人的彈珠才會一樣多？",
    "keywordsHighlight": [
      "移多補少",
      "給弟弟幾顆",
      "一樣多"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 8,
        "bottomCount": 4,
        "topLabel": "哥哥",
        "bottomLabel": "弟弟"
      }
    ],
    "options": [
      "1 顆",
      "2 顆",
      "4 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 看圖先比一比：哥哥比弟弟多出 4 顆發光的彈珠。",
      "② 如果把多出來的 4 顆全給弟弟，反而是弟弟變多 4 顆了！",
      "③ 要把多出來的 4 顆「一人一半」：給弟弟 2 顆，兩人就都是 6 顆囉！"
    ],
    "parentTip": "超容易誤選 4 顆！讓孩子拿 8 顆與 4 顆扣子一顆一顆搬家，就會明白只要搬「多出一半」就好。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S4-29",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "【串珠找規律】小美串了一串規律手鍊：「🔴 🔵 🔵 🔴 🔵 🔵 🔴 （　）」，請問括號裡下一顆應該串什麼顏色的珠子？",
    "keywordsHighlight": [
      "規律",
      "下一顆"
    ],
    "visuals": [
      {
        "type": "sequence_cards",
        "items": [
          "🔴",
          "🔵",
          "🔵",
          "🔴",
          "🔵",
          "🔵",
          "🔴",
          "❓"
        ]
      }
    ],
    "options": [
      "🔴 紅珠子",
      "🔵 藍珠子",
      "🟡 黃珠子"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 找找看哪幾個顏色一直重複出現：「🔴 🔵 🔵」3 顆一組！",
      "② 每一組都是「1 顆紅、2 顆藍」的順序在排隊。",
      "③ 第 7 顆是 🔴，代表新的一組開始了，所以下一顆是 🔵 藍珠子！"
    ],
    "parentTip": "教孩子用筆每 3 顆圈成一組（🔴🔵🔵），規律立刻看得一清二楚。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S5-30",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "【最短路線比長短】小螞蟻在方格紙走去麵包店：甲路線「向右走 3 格、再向上走 2 格」；乙路線「向右走 4 格、再向上走 3 格」；丙路線「向上走 2 格、再向右走 4 格」。哪一條路線最短？",
    "keywordsHighlight": [
      "最短路線",
      "哪一條路線最短"
    ],
    "visuals": [],
    "options": [
      "甲路線（共 5 步）",
      "乙路線（共 7 步）",
      "丙路線（共 6 步）"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 分別數出每條路線總共要走幾格：甲是 3 ＋ 2 ＝ 5 步。",
      "② 乙是 4 ＋ 3 ＝ 7 步，丙是 2 ＋ 4 ＝ 6 步。",
      "③ 5 步 ＜ 6 步 ＜ 7 步，所以甲路線步數最少、最短！"
    ],
    "parentTip": "遇到轉彎的方格路線，只要把每一段走的格數加起來，總格數最少的就是最短路線。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S4-31",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "【湊十魔術】桌上有 4 張魔法數字卡：3、6、4、8。請點選哪「2 張」卡片合起來剛好等於 10？",
    "keywordsHighlight": [
      "2 張",
      "合起來剛好等於 10"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "數字 3"
      },
      {
        "id": "b",
        "label": "數字 6"
      },
      {
        "id": "c",
        "label": "數字 4"
      },
      {
        "id": "d",
        "label": "數字 8"
      }
    ],
    "answer": [
      "b",
      "c"
    ],
    "check": {
      "kind": "split10",
      "a": 6,
      "b": 4,
      "expected": 10
    },
    "steps3": [
      "① 先試試看大數字 8：8 ＋ 2 ＝ 10，但桌上沒有 2。",
      "② 再試試 6：6 要配 4 才會變成 10，桌上有沒有 4 呢？有！",
      "③ 6 ＋ 4 ＝ 10，點選「數字 6」和「數字 4」就過關囉！"
    ],
    "parentTip": "練習從最大張的數字先配對看看（8 配 2、6 配 4），更有策略感！",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S5-32",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "【串珠抓錯】手鍊的規律是「🔺 🟡 🟦」每 3 顆重複一次。前 6 顆是「🔺 🟡 🟦 🔺 🟡 🟦」，第 7～9 顆卻串成「🔺 🟦 🟦」。請問這條手鍊裡哪一顆串錯了？",
    "keywordsHighlight": [
      "🔺 🟡 🟦",
      "哪一顆串錯了"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "p6",
        "label": "第 6 顆",
        "emoji": "🟦"
      },
      {
        "id": "p7",
        "label": "第 7 顆",
        "emoji": "🔺"
      },
      {
        "id": "p8",
        "label": "第 8 顆",
        "emoji": "🟦"
      },
      {
        "id": "p9",
        "label": "第 9 顆",
        "emoji": "🟦"
      }
    ],
    "answer": "p8",
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 一組的正確順序永遠是：1 🔺 ➔ 2 🟡 ➔ 3 🟦。",
      "② 第 7、8、9 顆應該也要是「🔺 🟡 🟦」。",
      "③ 題目第 8 顆卻放成了 🟦（原本應該是 🟡），所以第 8 顆錯了！"
    ],
    "parentTip": "請孩子在手鍊下面寫出「1、2、3、1、2、3、1、2、3」，數字 2 永遠要對齊 🟡。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S4-33",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "【湊十魔術師】幫小恐龍找一組「10 的分與合」好朋友！請自由挑兩個加起來剛好等於 10 的數字（例如 3 和 7），用積木拼出一條加法算式。",
    "keywordsHighlight": [
      "10 的分與合",
      "加起來剛好等於 10"
    ],
    "visuals": [],
    "answer": "3+7=10",
    "check": {
      "kind": "split10",
      "a": 3,
      "b": 7,
      "expected": 10
    },
    "steps3": [
      "① 只要兩個數字合起來剛好是 10 就都算對喔！",
      "② 例如：1＋9＝10、2＋8＝10、3＋7＝10、4＋6＝10、5＋5＝10。",
      "③ 用數字積木拼出「3 ＋ 7 ＝ 10」或你最喜歡的湊十組合吧！"
    ],
    "parentTip": "問問孩子「除了剛才拼的那組，你還能想出另一組湊 10 的好朋友嗎？」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S4-34",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "match_pairs",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "【路線步數連連看】小動物們走方格路線去野餐，請把每隻動物走的路和「總共走了幾步」連起來！",
    "keywordsHighlight": [
      "方格路線",
      "總共走了幾步"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "🐰 先走 2 格，再走 3 格"
        },
        {
          "id": "l2",
          "label": "🐶 先走 4 格，再走 4 格"
        },
        {
          "id": "l3",
          "label": "🐱 先走 1 格，再走 6 格"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "共 7 步"
        },
        {
          "id": "r2",
          "label": "共 5 步"
        },
        {
          "id": "r3",
          "label": "共 8 步"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 🐰 走了 2 ＋ 3 ＝ 5 步 ➔ 連到「共 5 步」。",
      "② 🐶 走了 4 ＋ 4 ＝ 8 步 ➔ 連到「共 8 步」。",
      "③ 🐱 走了 1 ＋ 6 ＝ 7 步 ➔ 連到「共 7 步」。"
    ],
    "parentTip": "先算出每一段合起來的步數，就能立刻比較不同路線誰長誰短！",
    "answerSource": "self_verified"
  },
  {
    "id": "U0-PRE.LOG-S5-35",
    "unitId": "U0",
    "unitRefs": [
      "U0"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "order_sort",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "【路線大比拚】4 位小朋友走方格路線去公園，請先算出每個人共走幾格，再依照「從最短到最長」點選 1 → 2 → 3 → 4！",
    "keywordsHighlight": [
      "從最短到最長"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "b",
        "label": "乙（右 5 格、上 4 格）"
      },
      {
        "id": "a",
        "label": "甲（右 2 格、上 2 格）"
      },
      {
        "id": "d",
        "label": "丁（右 1 格、上 2 格）"
      },
      {
        "id": "c",
        "label": "丙（右 3 格、上 3 格）"
      }
    ],
    "answer": [
      "d",
      "a",
      "c",
      "b"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先算總步數：丁 1＋2＝3 格、甲 2＋2＝4 格、丙 3＋3＝6 格、乙 5＋4＝9 格。",
      "② 比較大小：3 ＜ 4 ＜ 6 ＜ 9。",
      "③ 由短到長依序點選：丁（1）➔ 甲（2）➔ 丙（3）➔ 乙（4）！"
    ],
    "parentTip": "這題結合了「10 以內加法」與「路線比長短」，先在心裡記住 3、4、6、9 再排序就不會亂。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TEN-S1-01",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "盒子裡裝草莓，左邊裝滿 10 顆，右邊還有 4 顆，一共有幾顆草莓？",
    "keywordsHighlight": [
      "裝滿 10 顆",
      "還有 4 顆",
      "一共有"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 14,
        "caption": "左邊滿盒 10 顆，右邊零散 4 顆"
      }
    ],
    "options": [
      "13 顆",
      "14 顆",
      "15 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 14
    },
    "steps3": [
      "① 左邊一整盒滿了就是 10 顆，不用從 1 慢慢重數！",
      "② 從 10 接著往後數右邊的 4 顆：11、12、13、14。",
      "③ 10 顆和 4 顆合起來，一共有 14 顆草莓。"
    ],
    "parentTip": "請孩子先指著滿格的十格板說「10」，再一顆一顆接著數「11、12、13、14」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TEN-S1-02",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "10 顆糖果圈成 1 袋，圖裡有 2 個「10 個一圈」和零散的 3 顆，全部共有幾顆糖果？",
    "keywordsHighlight": [
      "10 個一圈",
      "2 個",
      "零散的 3 顆"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "bundle_circles",
        "count": 23,
        "caption": "每 10 顆圈成一圈，先數有幾圈，再數零散幾個"
      }
    ],
    "options": [
      "20 顆",
      "23 顆",
      "32 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 23
    },
    "steps3": [
      "① 先數圈起來的大包：10、20，共有 2 個十。",
      "② 再接著數零散的 3 顆：21、22、23。",
      "③ 2 個十和 3 個一合起來就是 23 顆。"
    ],
    "parentTip": "可提醒孩子「十位寫幾包、個位寫零散幾顆」，避免把 23 看反成 32。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.SEQ-S1-03",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "從 14 開始順著一個一個往後數：14、15、（　）、17、18，空格裡要填哪一個數？",
    "keywordsHighlight": [
      "順著",
      "往後數",
      "空格"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          14,
          15,
          null,
          17,
          18
        ],
        "step": 1,
        "showStepLabel": true,
        "caption": "順數跳跳看，每次多 1"
      }
    ],
    "options": [
      "16",
      "17",
      "19"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 16
    },
    "steps3": [
      "① 看箭頭方向，數字越來越多了，每次多 1。",
      "② 14 多 1 是 15，15 再多 1 就是 16。",
      "③ 檢查一下：15、16、17、18，順序完全接起來！"
    ],
    "parentTip": "請孩子沿著線唸出「14、15、16、17、18」，確認沒有跳號或唸反。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.SEQ-S2-04",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小青蛙從 22 開始往回倒數：22、21、（　）、19、18，石頭上寫著什麼數字？",
    "keywordsHighlight": [
      "往回倒數",
      "21",
      "19"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          22,
          21,
          null,
          19,
          18
        ],
        "step": -1,
        "showStepLabel": true,
        "caption": "從大到小倒數，每次少 1"
      }
    ],
    "options": [
      "20",
      "17",
      "23"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 20
    },
    "steps3": [
      "① 往回倒數就是數字變小，每次少 1。",
      "② 22 少 1 是 21，21 再少 1 就回到整十 20！",
      "③ 記住跨十轉彎口訣：21 → 20 → 19。"
    ],
    "parentTip": "「21 → 20 → 19」是最常卡住的地方，平時搭電梯或下樓梯可以一起倒數練習。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.CMP-S2-05",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "教室裡有 19 本繪本，老師準備了 21 個書套，1 本繪本包 1 個書套，書套夠不夠分？",
    "keywordsHighlight": [
      "19 本",
      "21 個",
      "夠不夠"
    ],
    "visuals": [],
    "options": [
      "夠，還會多出書套",
      "不夠，還少書套",
      "剛好分完不多不少"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 21
    },
    "steps3": [
      "① 1 本繪本配 1 個書套，只要比誰的數量比較大！",
      "② 書套有 21 個，繪本有 19 本，21 比 19 大。",
      "③ 書套比較多，所以夠分，還會多出來喔！"
    ],
    "parentTip": "引導孩子先找出「要比較哪兩個東西」，再比 21 和 19 誰大誰小。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.ORD-S1-06",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小動物排隊喝水，請點選「從左邊數過來第 4 隻」小動物。",
    "keywordsHighlight": [
      "從左邊數",
      "第 4 隻"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "single_ordinal",
        "direction": "left",
        "k": 4,
        "total": 6,
        "icons": [
          "🐶",
          "🐱",
          "🐰",
          "🐻",
          "🐼",
          "🦊"
        ],
        "highlightOnReveal": true
      }
    ],
    "tapItems": [
      {
        "id": "0",
        "label": "小狗",
        "emoji": "🐶"
      },
      {
        "id": "1",
        "label": "小貓",
        "emoji": "🐱"
      },
      {
        "id": "2",
        "label": "兔子",
        "emoji": "🐰"
      },
      {
        "id": "3",
        "label": "小熊",
        "emoji": "🐻"
      },
      {
        "id": "4",
        "label": "熊貓",
        "emoji": "🐼"
      },
      {
        "id": "5",
        "label": "狐狸",
        "emoji": "🦊"
      }
    ],
    "answer": "3",
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先看方向：題目說是「從左邊」開始數。",
      "② 從最左邊第 1 隻（🐶）往右數：1 🐶、2 🐱、3 🐰、4 🐻。",
      "③ 「第 4 隻」只有 1 隻，就是小熊 🐻！"
    ],
    "parentTip": "請孩子用手指從螢幕左邊開始點數 1、2、3、4，提醒有「第」字只選 1 隻。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.ORD-S2-07",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "桌上排了一排水果，請點選「從右邊數過來 3 個」水果（要全部都選到喔）。",
    "keywordsHighlight": [
      "從右邊數",
      "3 個"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "count_group",
        "direction": "right",
        "k": 3,
        "total": 6,
        "icons": [
          "🍎",
          "🍌",
          "🍇",
          "🍊",
          "🍓",
          "🍉"
        ],
        "highlightOnReveal": true
      }
    ],
    "tapItems": [
      {
        "id": "0",
        "label": "蘋果",
        "emoji": "🍎"
      },
      {
        "id": "1",
        "label": "香蕉",
        "emoji": "🍌"
      },
      {
        "id": "2",
        "label": "葡萄",
        "emoji": "🍇"
      },
      {
        "id": "3",
        "label": "橘子",
        "emoji": "🍊"
      },
      {
        "id": "4",
        "label": "草莓",
        "emoji": "🍓"
      },
      {
        "id": "5",
        "label": "西瓜",
        "emoji": "🍉"
      }
    ],
    "answer": [
      "3",
      "4",
      "5"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 題目說「3 個」，沒有「第」字，代表要選全部 3 個！",
      "② 從最右邊開始往左數 3 個：西瓜 🍉、草莓 🍓、橘子 🍊。",
      "③ 把這 3 個水果都點亮就對囉！"
    ],
    "parentTip": "對比「第 3 個（只圈 1 個）」與「3 個（圈起全部 3 個）」，讓孩子講一次差別。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TEN-S2-08",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "下面哪些數字卡片「比 25 大」？請把符合的卡片都點出來。",
    "keywordsHighlight": [
      "比 25 大",
      "都點出來"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "18",
        "label": "18"
      },
      {
        "id": "25",
        "label": "25"
      },
      {
        "id": "27",
        "label": "27"
      },
      {
        "id": "21",
        "label": "21"
      },
      {
        "id": "30",
        "label": "30"
      }
    ],
    "answer": [
      "27",
      "30"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 找比 25 大的數，就是往後數會出現的數字。",
      "② 25 跟 25 一樣大，不算比 25 大喔！18 和 21 都比 25 小。",
      "③ 只有 27 和 30 排在 25 後面，比 25 大。"
    ],
    "parentTip": "提醒孩子「一樣大」不算「比它大」，所以 25 本身不要圈。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.SEQ-S2-09",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請把這 4 張數字牌「由小到大」排好順序，依序點選 1 → 2 → 3 → 4。",
    "keywordsHighlight": [
      "由小到大",
      "排好順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "n24",
        "label": "24"
      },
      {
        "id": "n15",
        "label": "15"
      },
      {
        "id": "n29",
        "label": "29"
      },
      {
        "id": "n19",
        "label": "19"
      }
    ],
    "answer": [
      "n15",
      "n19",
      "n24",
      "n29"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先看前面十位數字：15、19 是一十幾，24、29 是二十幾。",
      "② 一十幾比較小，15 比 19 小，所以先排 15，再排 19。",
      "③ 二十幾裡面 24 比 29 小，全部排好是 15 → 19 → 24 → 29！"
    ],
    "parentTip": "兩位數比大小先看十位「一十幾還是二十幾」，再比個位，速度最快。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TEN-S2-10",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "動手連連看！把左邊「幾個十和幾個一」的提示，和右邊正確的數字連成一對。",
    "keywordsHighlight": [
      "連連看",
      "幾個十和幾個一"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "1 個十和 7 個一"
        },
        {
          "id": "l2",
          "label": "2 個十和 5 個一"
        },
        {
          "id": "l3",
          "label": "3 個十"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "30"
        },
        {
          "id": "r2",
          "label": "17"
        },
        {
          "id": "r3",
          "label": "25"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 1 個十和 7 個一：十位是 1、個位是 7 ➔ 17。",
      "② 2 個十和 5 個一：十位是 2、個位是 5 ➔ 25。",
      "③ 3 個十沒有多出個位，個位補 0 ➔ 30！"
    ],
    "parentTip": "問問孩子「3 個十旁邊沒有零散的，個位要寫什麼？對，寫 0 變成 30！」",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.DRW-S1-11",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "紙上已經有 14 個 ○ 了，題目想要變成「18 個」，還要再多補畫幾個 ○？請在白紙上畫出來再對答案。",
    "keywordsHighlight": [
      "已經有 14 個",
      "變成 18 個",
      "補畫幾個 ○"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 14,
        "caption": "目前有 14 個，要再補畫到 18 個"
      }
    ],
    "answer": "補畫 4 個 ○",
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先看圖：左邊有 10 個，右邊有 4 個，現在是 14 個。",
      "② 一邊畫 ○ 一邊接著數到 18：15、16、17、18。",
      "③ 數一數新畫的 ○，一共補畫了 4 個 ○！"
    ],
    "parentTip": "請孩子每多畫 1 個 ○ 就唸出下一個數字，唸到 18 立刻停筆。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.DRW-S2-12",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "圖裡共有 23 個 ○，但老師只要「20 個」，太多了！請在紙上用 ✕ 畫掉多出來的幾個 ○？",
    "keywordsHighlight": [
      "共有 23 個",
      "只要 20 個",
      "畫掉"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 23,
        "caption": "現在共有 23 個，只要留下 20 個"
      }
    ],
    "answer": "畫掉 3 個 ○",
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先找到 20 個：前面兩個滿格十格板剛好就是 20 個。",
      "② 多出來的是最右邊零散的那 3 個！",
      "③ 把零散的 3 個都用 ✕ 畫掉，剛好剩下 20 個。"
    ],
    "parentTip": "引導孩子先圈出或指著 2 盒滿的 20 個，就會立刻發現多出來要畫掉的是 3 個。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.SEQ-S3-13",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小螞蟻在數字石頭上往回走：22 → 21 →（　）→ 19 → 18，最容易卡住的轉彎處應該填幾？",
    "keywordsHighlight": [
      "往回走",
      "21",
      "19"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          22,
          21,
          null,
          19,
          18
        ],
        "step": -1,
        "showStepLabel": false,
        "caption": "注意方向：數字變大了還是變小了？"
      }
    ],
    "options": [
      "20",
      "22",
      "10"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 20
    },
    "steps3": [
      "① 先看頭尾：22 變成 21、後面還有 19 和 18，是越來越小！",
      "② 小心不要順手填成 22 或跳成 10 喔。",
      "③ 21 往回退一步是 20，再退一步才是 19，答案是 20。"
    ],
    "parentTip": "很多孩子看見 21 就想寫 22，讓孩子先唸完後面的 19、18 就能自己抓出方向。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.ORD-S3-14",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "看圖中綠色虛線框起來的小動物，這張圖表示的是什麼意思？",
    "keywordsHighlight": [
      "綠色虛線框",
      "意思"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "count_group",
        "direction": "right",
        "k": 4,
        "total": 7,
        "icons": [
          "🐶",
          "🐱",
          "🐰",
          "🐻",
          "🐼",
          "🦊",
          "🐸"
        ]
      }
    ],
    "options": [
      "從右邊數 4 隻（共 4 隻）",
      "從右邊數第 4 隻（只看 🐻）",
      "從左邊數 4 隻（共 4 隻）"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先看最上面藍字箭頭：寫著「從右邊數 ⬅️」。",
      "② 再看綠色虛線框：一口氣框住了 4 隻動物，不是只圈 1 隻。",
      "③ 所以它表示的是「從右邊數 4 隻（共 4 隻）」！"
    ],
    "parentTip": "考考孩子「如果只要『第 4 隻』，圖上會怎麼畫？」引導答出「只圈 🐻 1 隻」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TKT-S3-15",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "在診所排隊看醫生，小玉拿的是「27 號」號碼牌，在她前面已經排了幾位病人？",
    "keywordsHighlight": [
      "27 號",
      "前面",
      "幾位"
    ],
    "visuals": [],
    "options": [
      "26 位",
      "27 位",
      "28 位"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 26
    },
    "steps3": [
      "① 小玉自己是第 27 位，號碼從 1 號一路排到 27 號。",
      "② 問「她前面」有幾位，不能把小玉自己算進去！",
      "③ 從 1 號到 26 號都在小玉前面，所以前面排了 26 位。"
    ],
    "parentTip": "可以用小一點的數字舉例：「如果你拿 3 號，前面有 1 號和 2 號共 2 人，27 號前面就是 26 人！」",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TKT-S4-16",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "一排共有 24 個圖案，星星排在「第 21 個」，請問星星的後面還排了幾個圖案？",
    "keywordsHighlight": [
      "共有 24 個",
      "第 21 個",
      "後面"
    ],
    "visuals": [],
    "options": [
      "3 個",
      "4 個",
      "21 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 星星自己排在第 21 個，別把 21 直接當答案喔！",
      "② 從星星後面接著數到最後的第 24 個：第 22、第 23、第 24。",
      "③ 數一數總共數了 3 個，所以後面還排了 3 個圖案。"
    ],
    "parentTip": "請孩子伸出手指，從 21 往後數「22、23、24」，伸出幾根手指就是後面還有幾個。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.CMP-S3-17",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "野餐時準備了 24 根湯匙、20 根叉子和 22 支吸管，要分給 23 位小朋友，每人 1 根湯匙，湯匙夠不夠分？",
    "keywordsHighlight": [
      "24 根湯匙",
      "23 位",
      "湯匙夠不夠"
    ],
    "visuals": [],
    "options": [
      "夠，還多 1 根",
      "不夠，少 3 根",
      "不夠，少 1 根"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 24
    },
    "steps3": [
      "① 先圈出題目最後問誰：只問「湯匙夠不夠」！",
      "② 叉子 20 根和吸管 22 支是多餘條件，畫掉不要看。",
      "③ 湯匙有 24 根，小朋友 23 位，24 比 23 多 1，所以夠分還多 1 根！"
    ],
    "parentTip": "遇到出現三四樣東西的應用題，先請孩子圈出最後問的那樣東西，再回去找數字。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.SEQ-S4-18",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "太空梭倒數發射：30 → 29 → 28 → 27 → 26 →（　），最後一個括號要填幾？",
    "keywordsHighlight": [
      "倒數",
      "26",
      "最後一個"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          30,
          29,
          28,
          27,
          26,
          null
        ],
        "step": -1,
        "showStepLabel": false,
        "caption": "一路倒數，注意最後一格是誰"
      }
    ],
    "options": [
      "24",
      "25",
      "27"
    ],
    "answer": 1,
    "check": {
      "kind": "seq",
      "expected": 25
    },
    "steps3": [
      "① 先看清方向：30 變 29、28、27、26，是往回倒數！",
      "② 27 不是倒數喔，27 已經寫在 26 前面了。",
      "③ 26 少 1 是 25，答案是 25。"
    ],
    "parentTip": "提醒孩子寫完空格後，把整排「30、29、28、27、26、25」順口唸一遍檢查。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.ORD-S3-19",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "水果店擺了一排水果，請點選「從右邊數過來第 2 個」水果（小心不要從左邊數喔！）。",
    "keywordsHighlight": [
      "從右邊數",
      "第 2 個"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "蘋果",
        "emoji": "🍎"
      },
      {
        "id": "1",
        "label": "香蕉",
        "emoji": "🍌"
      },
      {
        "id": "2",
        "label": "葡萄",
        "emoji": "🍇"
      },
      {
        "id": "3",
        "label": "橘子",
        "emoji": "🍊"
      },
      {
        "id": "4",
        "label": "草莓",
        "emoji": "🍓"
      },
      {
        "id": "5",
        "label": "西瓜",
        "emoji": "🍉"
      }
    ],
    "answer": "4",
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 注意看：這次是「從右邊」數，不是從左邊的香蕉喔！",
      "② 最右邊第 1 個是西瓜 🍉，往左一個第 2 個是草莓 🍓。",
      "③ 只點選草莓 🍓 那一張卡片就對了。"
    ],
    "parentTip": "考題很愛突然把「從左邊」改成「從右邊」，請孩子唸題時先把「右邊」兩個字圈起來。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.CMP-S4-20",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "請把所有「比 18 大，而且比 23 小」的數字卡片都點選出來！（不含 18 和 23 喔）",
    "keywordsHighlight": [
      "比 18 大",
      "比 23 小",
      "都點選出來"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "18",
        "label": "18"
      },
      {
        "id": "19",
        "label": "19"
      },
      {
        "id": "21",
        "label": "21"
      },
      {
        "id": "23",
        "label": "23"
      },
      {
        "id": "25",
        "label": "25"
      }
    ],
    "answer": [
      "19",
      "21"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 18 和 23 剛好在門邊，不算比自己大或比自己小。",
      "② 站在 18 和 23 中間的數有 19、20、21、22。",
      "③ 卡片裡面有 19 和 21，把這兩張都點起來！"
    ],
    "parentTip": "讓孩子理解「比誰大、比誰小」就像找夾在兩個門牌中間的鄰居，不含門邊那兩戶。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TEN-S4-21",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "下面有 5 張數字卡，請點出「比 20 少 1」和「比 20 多 1」這兩張數字卡。",
    "keywordsHighlight": [
      "比 20 少 1",
      "比 20 多 1"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "18",
        "label": "18"
      },
      {
        "id": "19",
        "label": "19"
      },
      {
        "id": "20",
        "label": "20"
      },
      {
        "id": "21",
        "label": "21"
      },
      {
        "id": "22",
        "label": "22"
      }
    ],
    "answer": [
      "19",
      "21"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 先找到基準主角 20，不要把 20 也點進去喔。",
      "② 比 20 少 1 就是往前退一格：19。",
      "③ 比 20 多 1 就是往後走一格：21。所以點 19 和 21！"
    ],
    "parentTip": "練習找「某個數的前一個和後一個」，幫助孩子把 19—20—21 連成一條穩固的數線。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.SEQ-S4-22",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "order_sort",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小心方向！這次要「由大到小」倒著排，把這 5 張數字牌從最大排到最小。",
    "keywordsHighlight": [
      "由大到小",
      "從最大排到最小"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "n14",
        "label": "14"
      },
      {
        "id": "n26",
        "label": "26"
      },
      {
        "id": "n19",
        "label": "19"
      },
      {
        "id": "n30",
        "label": "30"
      },
      {
        "id": "n23",
        "label": "23"
      }
    ],
    "answer": [
      "n30",
      "n26",
      "n23",
      "n19",
      "n14"
    ],
    "check": {
      "kind": "seq",
      "expected": 5
    },
    "steps3": [
      "① 看清楚要求是「由大到小」，最大的要排第 1 個！",
      "② 三十最大：30，接著是二十幾的 26、23。",
      "③ 最後排一十幾的 19、14 ➔ 30 → 26 → 23 → 19 → 14。"
    ],
    "parentTip": "很多小孩習慣從小排到大而直接點最小的，作答前先唸出「最大的排第一個」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.TKT-S3-23",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "match_pairs",
    "misconceptionId": "M1_DIR_ORD",
    "question": "動物醫院叫號機壞掉了！請把左邊的「排隊位置」和右邊對應的「號碼牌」連起來。",
    "keywordsHighlight": [
      "排隊位置",
      "號碼牌",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "第 19 個排隊"
        },
        {
          "id": "l2",
          "label": "27 號的下一位"
        },
        {
          "id": "l3",
          "label": "前面已經有 20 人"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "21 號"
        },
        {
          "id": "r2",
          "label": "19 號"
        },
        {
          "id": "r3",
          "label": "28 號"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 第 19 個排隊，拿的就是 19 號。",
      "② 27 號的下一位接著叫號，拿到 28 號。",
      "③ 前面已經有 20 人（1～20 號），輪到自己就是第 21 位，拿 21 號！"
    ],
    "parentTip": "重點在最後一條：「前面有 20 人，那我是第幾位？」提醒別忘記把「自己」算進去！",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.DRW-S3-24",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "紙上畫了 17 個 ○，但小美要「25 個 ○」才夠做卡片，不夠幾個呢？請先畫 ○ 補滿第 2 個十格，再繼續補到 25 個！",
    "keywordsHighlight": [
      "17 個 ○",
      "25 個 ○",
      "補滿"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 17,
        "caption": "目前有 17 個，目標是 25 個"
      }
    ],
    "answer": "補畫 8 個 ○",
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 先看第 2 盒已經有 7 個，補上 3 個（18、19、20）就湊成滿的 20 個！",
      "② 從 20 再往後補畫到 25 個：21、22、23、24、25，又畫了 5 個。",
      "③ 前面補 3 個加上後面補 5 個，3 ＋ 5 ＝ 8，一共補畫 8 個 ○！"
    ],
    "parentTip": "用「先補滿整十（17 → 20 補 3 個），再數多出來的（20 → 25 補 5 個）」超好算！",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.ORD-S4-25",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "handdraw",
    "misconceptionId": "M1_DIR_ORD",
    "question": "請看範例圖的區別！現在請在白紙上畫 7 顆愛心，並把「從右邊數 3 顆」全部圈起來，再把「從左邊數第 2 顆」塗滿顏色。",
    "keywordsHighlight": [
      "畫 7 顆",
      "從右邊數 3 顆",
      "從左邊數第 2 顆"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "both_compare",
        "direction": "left",
        "k": 3,
        "total": 6,
        "icons": [
          "⭐",
          "⭐",
          "⭐",
          "⭐",
          "⭐",
          "⭐"
        ],
        "caption": "小提醒：上排示範「第 3 個」，下排示範「3 個」"
      }
    ],
    "answer": "右邊圈 3 顆、左邊第 2 顆塗色",
    "check": {
      "kind": "count",
      "expected": 7
    },
    "steps3": [
      "① 先畫出排成一橫排的 7 顆愛心。",
      "② 「從右邊數 3 顆」沒有「第」字，要把最右邊的 3 顆一起圈起來！",
      "③ 「從左邊數第 2 顆」有「第」字，只把左邊數來第 2 顆塗滿顏色。"
    ],
    "parentTip": "紙筆操作最能檢驗方向感，確認孩子沒有把兩個條件都從同一邊開始數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S4-26",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小朋友排隊領午餐，小安的前面有 4 個人，小安的後面有 5 個人，這一排總共有幾位小朋友？",
    "keywordsHighlight": [
      "前面有 4 個人",
      "後面有 5 個人",
      "總共有幾位"
    ],
    "visuals": [],
    "options": [
      "9 位",
      "10 位",
      "8 位"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 10
    },
    "steps3": [
      "① 畫圖想一想：○○○○（前面 4 人） ＋ ●（小安自己 1 人） ＋ ○○○○○（後面 5 人）。",
      "② 題目說「前面」和「後面」，都沒有算到小安自己喔！",
      "③ 4 ＋ 1 ＝ 5，5 ＋ 5 ＝ 10，這一排總共有 10 位小朋友！"
    ],
    "parentTip": "這是排隊必考邏輯：「前面幾人、後面幾人」千萬別忘了加中間的「自己 1 人」！",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S5-27",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "同學排成一列做體操，從前面數過來小美是第 4 個，從後面數過去小美也是第 4 個，這排共有幾個人？",
    "keywordsHighlight": [
      "從前面數",
      "從後面數",
      "共有幾個人"
    ],
    "visuals": [],
    "options": [
      "7 個",
      "8 個",
      "9 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 7
    },
    "steps3": [
      "① 從前面數小美是第 4 個，代表小美前面只有 3 個人！",
      "② 從後面數小美也是第 4 個，代表小美後面也只有 3 個人！",
      "③ 排起來是：3 個 ＋ 小美 1 個 ＋ 3 個，總共 3 ＋ 1 ＋ 3 ＝ 7 個人！"
    ],
    "parentTip": "容易錯選 8 個是因為把小美重複數了兩次！用「畫圓圈把小美塗黑」一看就懂。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S4-28",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "青蛙每次跳一樣遠：5 → 10 →（　）→ 20 → 25，問號石頭上要填什麼數？",
    "keywordsHighlight": [
      "每次跳一樣遠",
      "5 → 10",
      "20 → 25"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          5,
          10,
          null,
          20,
          25
        ],
        "step": 5,
        "showStepLabel": false,
        "caption": "仔細看數字之間的跳躍規律"
      }
    ],
    "options": [
      "12",
      "15",
      "18"
    ],
    "answer": 1,
    "check": {
      "kind": "seq",
      "expected": 15
    },
    "steps3": [
      "① 先看規律：5 跳到 10 多了 5，20 跳到 25 也多了 5！",
      "② 原來是「5 個一數」的跳數節奏：5、10、15、20、25。",
      "③ 所以問號石頭上要填 15！"
    ],
    "parentTip": "帶孩子用拍手節奏唸「5、10、15、20、25、30」，5 個一數會變成超直覺反射。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S5-29",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小兔子 2 個一數往回跳：26 → 24 → 22 →（　）→ 18，問號裡是哪一個數？",
    "keywordsHighlight": [
      "2 個一數",
      "往回跳",
      "22"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          26,
          24,
          22,
          null,
          18
        ],
        "step": -2,
        "showStepLabel": false,
        "caption": "觀察每次少了幾個"
      }
    ],
    "options": [
      "21",
      "20",
      "19"
    ],
    "answer": 1,
    "check": {
      "kind": "seq",
      "expected": 20
    },
    "steps3": [
      "① 26 → 24 → 22，每次都往回少 2！",
      "② 從 22 往回倒數 2 步：21、20。",
      "③ 檢查後面：20 再往回倒數 2 步剛好是 19、18，答案是 20！"
    ],
    "parentTip": "倒著「2 個一數」是高難度數感練習，能讓孩子對雙數與跨十更敏感。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S5-30",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "偵探猜數字：這個數「比 18 大、比 22 小」，而且「不是 19」，也不是「20」，它是誰？",
    "keywordsHighlight": [
      "比 18 大",
      "比 22 小",
      "不是 19"
    ],
    "visuals": [],
    "options": [
      "19",
      "20",
      "21"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 21
    },
    "steps3": [
      "① 先列出「比 18 大、比 22 小」的所有候選人：19、20、21。",
      "② 線索說不是 19、也不是 20，把 19 和 20 劃掉！",
      "③ 最後只剩下 21，謎底就是 21！"
    ],
    "parentTip": "教孩子「先列名單，再逐條刪掉」，這就是小一最棒的邏輯消去法！",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S4-31",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "我們要「2 個一數」從 16 往後數到 24：16、18、20、22、24。請點出「剛才沒有唸到」的數字卡片！",
    "keywordsHighlight": [
      "2 個一數",
      "16 往後數到 24",
      "沒有唸到"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "18",
        "label": "18"
      },
      {
        "id": "19",
        "label": "19"
      },
      {
        "id": "20",
        "label": "20"
      },
      {
        "id": "23",
        "label": "23"
      },
      {
        "id": "24",
        "label": "24"
      }
    ],
    "answer": [
      "19",
      "23"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 先用「沒有唸到」當目標，小心別點成有唸到的喔！",
      "② 2 個一數唸到的數字是 16、18、20、22、24。",
      "③ 19 和 23 沒有被唸到，把它們點出來！"
    ],
    "parentTip": "故意反問「哪幾個沒有唸到」，能訓練孩子看清楚題目條件，不靠反射作答。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S5-32",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "tap_select",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "找出密碼數！它「在 25 和 30 之間」，而且「個位數字比 7 大」，把符合條件的數字都點出來！",
    "keywordsHighlight": [
      "在 25 和 30 之間",
      "個位數字比 7 大"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "25",
        "label": "25"
      },
      {
        "id": "27",
        "label": "27"
      },
      {
        "id": "28",
        "label": "28"
      },
      {
        "id": "29",
        "label": "29"
      },
      {
        "id": "30",
        "label": "30"
      }
    ],
    "answer": [
      "28",
      "29"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 在 25 和 30 之間的數有 26、27、28、29。",
      "② 看最後面的「個位數字」：27 的個位是 7，沒有比 7 大喔！",
      "③ 個位 8 和 9 都比 7 大，所以密碼數是 28 和 29！"
    ],
    "parentTip": "請孩子指一指「個位數字」在哪裡（右邊那一位），再比較 7、8、9 誰比較大。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S4-33",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "order_sort",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請把「5 個一數」的車站牌，照順序從 10 排到 30（1 → 2 → 3 → 4 → 5）。",
    "keywordsHighlight": [
      "5 個一數",
      "從 10 排到 30"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "n25",
        "label": "25"
      },
      {
        "id": "n10",
        "label": "10"
      },
      {
        "id": "n30",
        "label": "30"
      },
      {
        "id": "n15",
        "label": "15"
      },
      {
        "id": "n20",
        "label": "20"
      }
    ],
    "answer": [
      "n10",
      "n15",
      "n20",
      "n25",
      "n30"
    ],
    "check": {
      "kind": "seq",
      "expected": 5
    },
    "steps3": [
      "① 從 10 開始，每次加 5 往後找下一站！",
      "② 10 ➔ 15 ➔ 20，再來是 25 ➔ 30。",
      "③ 順序排出來就是：10 → 15 → 20 → 25 → 30。"
    ],
    "parentTip": "唸完這排數字時，可以讓孩子觀察個位數字「0、5、0、5、0」的神奇規律！",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S5-34",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "order_sort",
    "misconceptionId": "M1_DIR_ORD",
    "question": "四隻小動物住同一排，照門牌號碼「從小到大」排好：小兔是 21 號、小熊比 20 少 1、小狗在 21 號的下一間、小貓拿 25 號。請依門牌從小到大點選！",
    "keywordsHighlight": [
      "門牌號碼",
      "從小到大",
      "比 20 少 1",
      "下一間"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "rab",
        "label": "🐰 小兔"
      },
      {
        "id": "bear",
        "label": "🐻 小熊"
      },
      {
        "id": "dog",
        "label": "🐶 小狗"
      },
      {
        "id": "cat",
        "label": "🐱 小貓"
      }
    ],
    "answer": [
      "bear",
      "rab",
      "dog",
      "cat"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先算出每隻動物的號碼：小熊比 20 少 1 ➔ 19 號；小兔 ➔ 21 號。",
      "② 小狗在 21 號的下一間 ➔ 22 號；小貓 ➔ 25 號。",
      "③ 從小到大排好：19 號 🐻 → 21 號 🐰 → 22 號 🐶 → 25 號 🐱！"
    ],
    "parentTip": "像偵探破案一樣，先把文字線索轉成實際門牌數字，再排順序就不容易亂。",
    "answerSource": "self_verified"
  },
  {
    "id": "U6-NUM.MOR-S5-35",
    "unitId": "U6",
    "unitRefs": [
      "U6"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "森林數字偵探！把左邊的「神秘線索」和右邊正確的「神秘數字」連成一對。",
    "keywordsHighlight": [
      "神秘線索",
      "神秘數字",
      "連成一對"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "比 28 多 1、比 30 少 1"
        },
        {
          "id": "l2",
          "label": "排第 16 的前一個"
        },
        {
          "id": "l3",
          "label": "從 22 往回數 2 個"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "20"
        },
        {
          "id": "r2",
          "label": "29"
        },
        {
          "id": "r3",
          "label": "15"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 夾在 28 和 30 中間的數是 29。",
      "② 排第 16 的前一個數字是 15。",
      "③ 從 22 往回數 2 個：21、20，所以連到 20！"
    ],
    "parentTip": "每一條線索就像小謎語，陪孩子把線索唸出來、想清楚再連線。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.BAS-S1-01",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "草地上有 3 隻白兔和 2 隻灰兔，合起來一共有幾隻兔子？",
    "keywordsHighlight": [
      "合起來",
      "一共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 2,
        "leftLabel": "白兔",
        "rightLabel": "灰兔"
      }
    ],
    "options": [
      "4 隻",
      "5 隻",
      "6 隻"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 把白兔和灰兔合起來，要用加法（＋）。",
      "② 先數白兔 3 隻，再接著數灰兔：4、5。",
      "③ 3 ＋ 2 ＝ 5，一共有 5 隻兔子。"
    ],
    "parentTip": "請孩子指著藍點 3 往後接著數綠點 4、5，練習不用每次都從 1 重數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.BAS-S1-02",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "樹上原來有 4 隻小鳥，又飛來了 5 隻，現在樹上一共有幾隻小鳥？請用積木拼出算式。",
    "keywordsHighlight": [
      "原來",
      "又飛來",
      "一共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 5,
        "leftLabel": "原來",
        "rightLabel": "又飛來"
      }
    ],
    "answer": "4+5=9",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 5,
      "expected": 9
    },
    "steps3": [
      "① 「又飛來」表示數量變多了，要用加法。",
      "② 原來 4 隻加上又飛來 5 隻，接著數 5、6、7、8、9。",
      "③ 算式拼成 4 ＋ 5 ＝ 9，共有 9 隻小鳥。"
    ],
    "parentTip": "引導孩子說出「原來有 4 隻，又飛來 5 隻」，再對應數字積木擺放。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.BAS-S1-03",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "左邊盒子有 5 顆紅球，右邊盒子有 4 顆藍球，兩盒合起來共有幾顆球？",
    "keywordsHighlight": [
      "合起來",
      "共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 4,
        "leftLabel": "紅球",
        "rightLabel": "藍球"
      }
    ],
    "options": [
      "8 顆",
      "9 顆",
      "10 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 5,
      "b": 4,
      "expected": 9
    },
    "steps3": [
      "① 兩盒合起來求全部，用加法算式 5 ＋ 4。",
      "② 從 5 往後數 4 顆：6、7、8、9。",
      "③ 5 ＋ 4 ＝ 9，共有 9 顆球。"
    ],
    "parentTip": "可伸出一隻手代表 5 顆紅球，另一手比出 4 根手指一起數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.ZER-S1-04",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "第一個盤子沒有餅乾，第二個盤子有 6 片餅乾，兩個盤子合起來共有幾片餅乾？",
    "keywordsHighlight": [
      "沒有",
      "合起來",
      "共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 0,
        "right": 6,
        "leftLabel": "第一盤",
        "rightLabel": "第二盤"
      }
    ],
    "options": [
      "0 片",
      "6 片",
      "7 片"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 0,
      "b": 6,
      "expected": 6
    },
    "steps3": [
      "① 「沒有」就是 0，第一盤有 0 片餅乾。",
      "② 0 加上任何數，答案還是原本的數。",
      "③ 0 ＋ 6 ＝ 6，兩個盤子共有 6 片餅乾。"
    ],
    "parentTip": "拿兩個真實空盤示範，讓孩子親眼看見「0 加上 6 還是 6」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.DOT-S1-05",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "魚缸裡原本有 2 條金魚，爸爸又放進 5 條，先在紙上畫 ○ 代表金魚，再寫出加法算式算算看共有幾條？",
    "keywordsHighlight": [
      "原本",
      "又放進",
      "共有"
    ],
    "visuals": [],
    "answer": "2+5=7",
    "check": {
      "kind": "add",
      "a": 2,
      "b": 5,
      "expected": 7
    },
    "steps3": [
      "① 先畫 2 個 ○ 代表原本的金魚，空一格再畫 5 個 ○ 代表又放進來的。",
      "② 全部數一數：1、2、3、4、5、6、7，一共有 7 個 ○。",
      "③ 算式寫成 2 ＋ 5 ＝ 7，共有 7 條金魚。"
    ],
    "parentTip": "請孩子把兩堆 ○ 中間稍微隔開，檢查數量有沒有多畫或漏畫。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.ZER-S2-06",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "大盒裡有 7 個銅鑼燒，小盒裡沒有銅鑼燒，兩盒一共有幾個銅鑼燒？請用積木拼出算式。",
    "keywordsHighlight": [
      "沒有",
      "一共有"
    ],
    "visuals": [],
    "answer": "7+0=7",
    "check": {
      "kind": "add",
      "a": 7,
      "b": 0,
      "expected": 7
    },
    "steps3": [
      "① 大盒有 7 個，小盒「沒有」就是 0 個。",
      "② 7 加上 0，數量沒有增加，還是 7。",
      "③ 算式拼成 7 ＋ 0 ＝ 7，一共有 7 個銅鑼燒。"
    ],
    "parentTip": "提醒孩子看到「沒有」要立刻翻譯成數字「0」，不要漏掉小盒喔！",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.BAS-S2-07",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小美有 6 張貼紙，姊姊又送給她 4 張，小美現在共有幾張貼紙？請用積木拼出算式。",
    "keywordsHighlight": [
      "又送給",
      "共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 6,
        "right": 4,
        "leftLabel": "小美原有",
        "rightLabel": "姊姊送"
      }
    ],
    "answer": "6+4=10",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 4,
      "expected": 10
    },
    "steps3": [
      "① 「又送給她」表示貼紙變多，要用加法。",
      "② 6 和 4 是好朋友，合起來剛好湊成 10！",
      "③ 算式拼成 6 ＋ 4 ＝ 10，現在共有 10 張貼紙。"
    ],
    "parentTip": "練習「6 和 4 合起來是 10」的十的組合，以後心算會又快又準。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.DOT-S2-08",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "桌上有 4 顆綠蘋果和 4 顆紅蘋果，先畫 ○ 把兩種蘋果分開畫出來，再寫算式算算看共有幾顆蘋果？",
    "keywordsHighlight": [
      "共有"
    ],
    "visuals": [],
    "answer": "4+4=8",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 4,
      "expected": 8
    },
    "steps3": [
      "① 左邊畫 4 個 ○ 代表綠蘋果，右邊也畫 4 個 ○ 代表紅蘋果。",
      "② 從 4 往後接著數 4 個：5、6、7、8。",
      "③ 算式寫成 4 ＋ 4 ＝ 8，共有 8 顆蘋果。"
    ],
    "parentTip": "兩個數字相同時，孩子常看漏第二個 4，畫兩堆 ○ 最能看清楚！",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S2-09",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "動手連連看！把左右兩邊答案一樣的加法算式連成一對。",
    "keywordsHighlight": [
      "連連看",
      "答案一樣"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "2 ＋ 3"
        },
        {
          "id": "l2",
          "label": "4 ＋ 4"
        },
        {
          "id": "l3",
          "label": "0 ＋ 9"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "5 ＋ 4"
        },
        {
          "id": "r2",
          "label": "1 ＋ 4"
        },
        {
          "id": "r3",
          "label": "3 ＋ 5"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先算出左邊：2＋3＝5、4＋4＝8、0＋9＝9。",
      "② 再算出右邊：5＋4＝9、1＋4＝5、3＋5＝8。",
      "③ 把答案都是 5、8、9 的牌子連在一起就對了！"
    ],
    "parentTip": "請孩子在心裡默算或手指比出每個算式的答案，配對就不會連錯線。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S2-10",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請點選下面所有「答案是 8」的加法算式牌子！（可選多個）",
    "keywordsHighlight": [
      "答案是 8"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "3 ＋ 5"
      },
      {
        "id": "1",
        "label": "2 ＋ 7"
      },
      {
        "id": "2",
        "label": "8 ＋ 0"
      },
      {
        "id": "3",
        "label": "4 ＋ 3"
      },
      {
        "id": "4",
        "label": "6 ＋ 2"
      }
    ],
    "answer": [
      "0",
      "2",
      "4"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 一個一個算：3＋5＝8、2＋7＝9、8＋0＝8、4＋3＝7、6＋2＝8。",
      "② 找出算出來等於 8 的算式。",
      "③ 所以要點選 3＋5、8＋0 和 6＋2 這三張牌子！"
    ],
    "parentTip": "可以讓孩子一張一張唸出來並報出答案，練習 8 的各種組合。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.BAS-S2-11",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "算算看，3 ＋ 7 合起來是多少？",
    "keywordsHighlight": [
      "合起來"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 7,
        "leftLabel": "先有 3",
        "rightLabel": "再加 7"
      }
    ],
    "options": [
      "9",
      "10",
      "8"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 7,
      "expected": 10
    },
    "steps3": [
      "① 3 ＋ 7 跟 7 ＋ 3 算出來一樣大喔！",
      "② 從比較大的 7 開始往後數 3 個：8、9、10。",
      "③ 3 ＋ 7 ＝ 10，合起來是 10。"
    ],
    "parentTip": "教孩子「從大數接著數小數」的偷吃步：算 3+7 時從 7 開始數 3 步更快！",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.BAS-S2-12",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "公車上原來有 5 位乘客，到站後又上來 3 位乘客，現在車上有幾位乘客？請用積木拼出算式。",
    "keywordsHighlight": [
      "原來",
      "又上來",
      "現在"
    ],
    "visuals": [],
    "answer": "5+3=8",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 3,
      "expected": 8
    },
    "steps3": [
      "① 原來有 5 位，「又上來」3 位代表變多了，用加法。",
      "② 從 5 往後數 3 位：6、7、8。",
      "③ 算式拼成 5 ＋ 3 ＝ 8，現在車上有 8 位乘客。"
    ],
    "parentTip": "確認孩子有分清楚「又上來（加法）」和「下車（減法）」的生活語意。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S3-13",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "籃子裡有 3 顆蘋果、2 根香蕉和 5 顆橘子，蘋果和橘子合起來一共有幾顆？請用積木拼出算式。",
    "keywordsHighlight": [
      "蘋果",
      "橘子",
      "合起來"
    ],
    "visuals": [],
    "answer": "3+5=8",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 5,
      "expected": 8
    },
    "steps3": [
      "① 先圈出最後問的是誰：題目只問「蘋果」和「橘子」，沒有問香蕉喔！",
      "② 把沒問到的 2 根香蕉劃掉不看，只取蘋果 3 顆和橘子 5 顆。",
      "③ 算式拼成 3 ＋ 5 ＝ 8，共有 8 顆。"
    ],
    "parentTip": "提醒孩子先看最後一句問號在問哪兩種水果，沒問到的數字不要亂加！",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.ZER-S3-14",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小軒玩投籃遊戲，第一次投進 8 球，兩次加起來剛好也是 8 球，請問第二次投進幾球？",
    "keywordsHighlight": [
      "第一次",
      "加起來",
      "也是 8 球"
    ],
    "visuals": [
      {
        "type": "formula_builder",
        "parts": [
          "8",
          "＋",
          "？",
          "＝",
          "8"
        ],
        "labels": [
          "第一次",
          "",
          "第二次",
          "",
          "總共"
        ]
      }
    ],
    "options": [
      "0 球",
      "1 球",
      "8 球"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 8,
      "b": 0,
      "expected": 8
    },
    "steps3": [
      "① 第一次已經有 8 球，加上第二次還是 8 球，表示一球都沒多出來。",
      "② 8 ＋ 0 ＝ 8，一球都沒有投進就是 0 球。",
      "③ 所以第二次投進了 0 球。"
    ],
    "parentTip": "很多孩子看到兩個 8 會直覺選 8 球，可用算式 8 + ( ) = 8 帶他檢查。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S3-15",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "左手沒有彈珠，右手也沒有彈珠，兩隻手合起來共有幾顆彈珠？",
    "keywordsHighlight": [
      "沒有",
      "也沒有",
      "合起來"
    ],
    "visuals": [],
    "options": [
      "0 顆",
      "1 顆",
      "2 顆"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 0,
      "b": 0,
      "expected": 0
    },
    "steps3": [
      "① 左手「沒有」＝ 0 顆，右手「也沒有」＝ 0 顆。",
      "② 0 加上 0 還是空空的，不會變出彈珠喔！",
      "③ 0 ＋ 0 ＝ 0，一共有 0 顆彈珠。"
    ],
    "parentTip": "請孩子張開兩隻空空的手掌心看看，加深「0 + 0 = 0」的直覺。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S3-16",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小凱吃了 5 顆葡萄，小安吃的葡萄和小凱一樣多，兩人一共吃了幾顆葡萄？請用積木拼出算式。",
    "keywordsHighlight": [
      "一樣多",
      "一共"
    ],
    "visuals": [],
    "answer": "5+5=10",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 5,
      "expected": 10
    },
    "steps3": [
      "① 題目只出現一個數字 5，但「一樣多」代表小安也吃了 5 顆！",
      "② 把小凱的 5 顆和小安的 5 顆合起來。",
      "③ 算式拼成 5 ＋ 5 ＝ 10，兩人一共吃了 10 顆。"
    ],
    "parentTip": "孩子常找不到第二個數字而卡住，引導他把「一樣多」換成一樣的數字 5。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.CMP-S3-17",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "算一算並比比看，下面哪一個算式的答案「最大」？",
    "keywordsHighlight": [
      "比比看",
      "最大"
    ],
    "visuals": [],
    "options": [
      "0 ＋ 9",
      "3 ＋ 5",
      "4 ＋ 6"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 10
    },
    "steps3": [
      "① 先算出三個算式的答案：0＋9＝9、3＋5＝8、4＋6＝10。",
      "② 比較 9、8、10 誰最大：10 ＞ 9 ＞ 8。",
      "③ 所以 4 ＋ 6 的答案最大！"
    ],
    "parentTip": "請孩子在選項旁邊先默默記住三個得數，再挑出最大的數字。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S3-18",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "match_pairs",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "把左右兩邊答案相同的算式連起來！（小心算清楚裡面的 0 喔）",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "6 ＋ 0"
        },
        {
          "id": "l2",
          "label": "3 ＋ 7"
        },
        {
          "id": "l3",
          "label": "2 ＋ 5"
        },
        {
          "id": "l4",
          "label": "4 ＋ 5"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "5 ＋ 4"
        },
        {
          "id": "r2",
          "label": "0 ＋ 6"
        },
        {
          "id": "r3",
          "label": "5 ＋ 5"
        },
        {
          "id": "r4",
          "label": "0 ＋ 7"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r4",
      "l4": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 左邊算一算：6＋0＝6、3＋7＝10、2＋5＝7、4＋5＝9。",
      "② 右邊算一算：5＋4＝9、0＋6＝6、5＋5＝10、0＋7＝7。",
      "③ 把 6 連 6、10 連 10、7 連 7、9 連 9！"
    ],
    "parentTip": "提醒孩子 6+0 和 0+6 順序顛倒但答案都是 6，不用重數一次。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S3-19",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "請點選下面所有「算出來剛好等於 9」的算式卡片！（可選多個）",
    "keywordsHighlight": [
      "剛好等於 9"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "0 ＋ 9"
      },
      {
        "id": "1",
        "label": "4 ＋ 4"
      },
      {
        "id": "2",
        "label": "3 ＋ 6"
      },
      {
        "id": "3",
        "label": "5 ＋ 5"
      },
      {
        "id": "4",
        "label": "7 ＋ 2"
      }
    ],
    "answer": [
      "0",
      "2",
      "4"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 算出每張牌：0＋9＝9、4＋4＝8、3＋6＝9、5＋5＝10、7＋2＝9。",
      "② 題目要的是「剛好等於 9」，8 和 10 都不能選喔。",
      "③ 點選 0＋9、3＋6 和 7＋2 這三張！"
    ],
    "parentTip": "特別檢查孩子有沒有把 0 + 9 漏掉，或是誤把 4 + 4 當成 9。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.DOT-S3-20",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "handdraw",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小貓釣魚，上午釣到 6 條魚，下午一條也沒有釣到，先畫 ○ 表示上午和下午釣到的魚，再寫出加法算式算算看一共釣到幾條？",
    "keywordsHighlight": [
      "沒有",
      "一共"
    ],
    "visuals": [],
    "answer": "6+0=6",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 0,
      "expected": 6
    },
    "steps3": [
      "① 上午區畫 6 個 ○；下午一條也沒有，所以下午區畫 0 個（留空白不畫）。",
      "② 數數看全部只有上午的 6 個 ○。",
      "③ 算式寫成 6 ＋ 0 ＝ 6，一共釣到 6 條魚。"
    ],
    "parentTip": "問問孩子「下午區為什麼空空的？」讓他用自己的話說出「0 就是沒有」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S4-21",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M1_DIR_ORD",
    "question": "第 1 排有 3 個男生，第 2 排有 6 個男生，這兩排一共有幾個男生？請用積木拼出算式。",
    "keywordsHighlight": [
      "第 1 排",
      "第 2 排",
      "一共有"
    ],
    "visuals": [],
    "answer": "3+6=9",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 6,
      "expected": 9
    },
    "steps3": [
      "① 「第 1 排、第 2 排」是排隊的編號，不能拿來相加喔！",
      "② 要加的是男生的人數：3 個男生和 6 個男生。",
      "③ 算式拼成 3 ＋ 6 ＝ 9，共有 9 個男生。"
    ],
    "parentTip": "遇到帶「第幾」的題目，先幫孩子用手指把「第 1、第 2」蓋住，只看人數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S4-22",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "下面哪一個問題「不能」用「6 ＋ 4」來算？",
    "keywordsHighlight": [
      "不能",
      "6 ＋ 4"
    ],
    "visuals": [],
    "options": [
      "桌上有 6 顆糖和 4 顆巧克力，共有幾顆？",
      "盒裡有 6 枝筆，又放進 4 枝，共有幾枝？",
      "共有 6 顆草莓，吃掉 4 顆，還剩幾顆？"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 第一個把兩堆合起來、第二個又放進 4 枝，都變多了，要用 6 ＋ 4。",
      "② 第三個「吃掉 4 顆，還剩幾顆」變少了，應該要用減法 6 － 4。",
      "③ 所以第三個問題不能用 6 ＋ 4 來算！"
    ],
    "parentTip": "不要只看數字 6 和 4 就選答案，帶孩子一起分辨「變多」還是「變少」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.TRP-S4-23",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "花瓶裡有 4 朵紅花，黃花和紅花一樣多，白花有 2 朵。請問紅花和白花一共有幾朵？請用積木拼出算式。",
    "keywordsHighlight": [
      "紅花",
      "白花",
      "一共有"
    ],
    "visuals": [],
    "answer": "4+2=6",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 2,
      "expected": 6
    },
    "steps3": [
      "① 先看題目最後問誰：只問「紅花和白花」，沒有問黃花喔！",
      "② 黃花的線索先跳過不看，紅花有 4 朵、白花有 2 朵。",
      "③ 算式拼成 4 ＋ 2 ＝ 6，一共有 6 朵。"
    ],
    "parentTip": "這題考閱讀專注力！讀完題目先確認要算哪兩種花，別被「一樣多」拉走。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.CMP-S4-24",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "下面哪一個算式的答案「比 7 小」？",
    "keywordsHighlight": [
      "比 7 小"
    ],
    "visuals": [],
    "options": [
      "7 ＋ 2",
      "0 ＋ 7",
      "4 ＋ 2"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 6
    },
    "steps3": [
      "① 7 ＋ 2 ＝ 9（比 7 大），0 ＋ 7 ＝ 7（跟 7 一樣大）。",
      "② 4 ＋ 2 ＝ 6，6 比 7 小！",
      "③ 所以答案比 7 小的算式是 4 ＋ 2。"
    ],
    "parentTip": "「跟 7 一樣大」不算比 7 小喔！這也是考卷最常考的文字陷阱。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S4-25",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "match_pairs",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "動手連連看！把左右兩邊答案一樣的算式連起來。",
    "keywordsHighlight": [
      "連連看",
      "答案一樣"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "1 ＋ 9"
        },
        {
          "id": "l2",
          "label": "0 ＋ 8"
        },
        {
          "id": "l3",
          "label": "3 ＋ 3"
        },
        {
          "id": "l4",
          "label": "2 ＋ 3"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "5 ＋ 0"
        },
        {
          "id": "r2",
          "label": "4 ＋ 4"
        },
        {
          "id": "r3",
          "label": "2 ＋ 4"
        },
        {
          "id": "r4",
          "label": "5 ＋ 5"
        }
      ]
    },
    "answer": {
      "l1": "r4",
      "l2": "r2",
      "l3": "r3",
      "l4": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 左邊算出：1＋9＝10、0＋8＝8、3＋3＝6、2＋3＝5。",
      "② 右邊算出：5＋0＝5、4＋4＝8、2＋4＝6、5＋5＝10。",
      "③ 把 10 連 10、8 連 8、6 連 6、5 連 5 就完成啦！"
    ],
    "parentTip": "4 組數字很接近（5、6、8、10），配對時鼓勵孩子每條線都複誦一次答案。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S4-26",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "湊十魔術師！桌上有 4 張數字卡：2、3、7、9，請點選「合起來剛好等於 10」的那 2 張卡片！（選 2 張）",
    "keywordsHighlight": [
      "合起來",
      "等於 10"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "2"
      },
      {
        "id": "1",
        "label": "3"
      },
      {
        "id": "2",
        "label": "7"
      },
      {
        "id": "3",
        "label": "9"
      }
    ],
    "answer": [
      "1",
      "2"
    ],
    "check": {
      "kind": "count",
      "expected": 10
    },
    "steps3": [
      "① 想一想 10 的好朋友配對：1 配 9、2 配 8、3 配 7。",
      "② 桌上有 3 和 7，合起來 3 ＋ 7 ＝ 10！（2 配 9 是 11 不對喔）",
      "③ 所以要點選 3 和 7 這兩張卡片！"
    ],
    "parentTip": "帶孩子背一背「1 和 9、2 和 8、3 和 7、4 和 6、5 和 5」湊十歌。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S4-27",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "數字卡有 1、4、6、8，只有兩張合起來剛好是 10！請找出它們並用積木拼出加法算式。",
    "keywordsHighlight": [
      "合起來",
      "剛好是 10"
    ],
    "visuals": [],
    "answer": "4+6=10",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 6,
      "expected": 10
    },
    "steps3": [
      "① 試著配配看：1 配 8 只有 9，4 配 8 超過 10。",
      "② 4 和 6 是湊十好朋友，4 ＋ 6 剛好等於 10！",
      "③ 算式拼成 4 ＋ 6 ＝ 10。"
    ],
    "parentTip": "讓孩子先用「10 的好朋友」直接猜，再用點數驗證是不是剛好 10。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.LOG-S4-28",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "天平告訴我們：🍎 ＋ 🍎 ＝ 6，而且 🍎 ＋ 🍌 ＝ 8。想一想，1 顆 🍌 代表多少？",
    "keywordsHighlight": [
      "🍎 ＋ 🍎 ＝ 6",
      "🍎 ＋ 🍌 ＝ 8"
    ],
    "visuals": [
      {
        "type": "formula_builder",
        "parts": [
          "🍎",
          "＋",
          "🍎",
          "＝",
          "6"
        ],
        "labels": [
          "相同",
          "",
          "相同",
          "",
          "共 6"
        ]
      }
    ],
    "options": [
      "3",
      "5",
      "2"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 兩個一樣的 🍎 合起來是 6：想一想 3 ＋ 3 ＝ 6，所以 🍎 ＝ 3。",
      "② 把 🍎 換成 3：3 ＋ 🍌 ＝ 8。",
      "③ 從 3 往上數到 8 需要 5（3 ＋ 5 ＝ 8），所以 🍌 ＝ 5！"
    ],
    "parentTip": "這是好玩的代換遊戲！先破譯「兩個一樣的水果」，再填進第二條算式。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.LOG-S4-29",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "不用知道 ○ 是多少，想一想：「○ ＋ 3」和「○ ＋ 5」這兩個算式，哪一個算出來的答案比較大？",
    "keywordsHighlight": [
      "○ ＋ 3",
      "○ ＋ 5",
      "比較大"
    ],
    "visuals": [],
    "options": [
      "○ ＋ 3 比較大",
      "○ ＋ 5 比較大",
      "兩個一樣大"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 兩個算式前面都有一樣多的 ○。",
      "② 原本一樣多時，多加上 5 個一定比多加上 3 個還要多！",
      "③ 所以「○ ＋ 5」比較大，不用硬算就知道。"
    ],
    "parentTip": "可舉例讓孩子感受：兩個人原本糖果一樣多，誰又多拿到 5 顆就誰最多。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.LOG-S4-30",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小朋友排隊買冰淇淋，小宇前面有 3 個人，後面有 4 個人，這排一共有幾個人？",
    "keywordsHighlight": [
      "前面有 3 個人",
      "後面有 4 個人",
      "一共"
    ],
    "visuals": [],
    "options": [
      "7 個人",
      "8 個人",
      "9 個人"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 畫圖想想看：前面 3 人（○○○），中間是小宇（●），後面 4 人（○○○○）。",
      "② 千萬不能忘記把「小宇自己（1 人）」也算進去！",
      "③ 3 ＋ 1 ＝ 4，再加後面的 4 人：4 ＋ 4 ＝ 8，一共有 8 個人。"
    ],
    "parentTip": "排隊題最容易忘記算自己！在紙上畫「○○○ ● ○○○○」馬上就懂。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.LOG-S5-31",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "動腦猜猜看：⭐ ＋ ⭐ ＝ 10，如果 ⭐ ＋ 🌙 ＝ 9，那麼 🌙 是多少？",
    "keywordsHighlight": [
      "⭐ ＋ ⭐ ＝ 10",
      "⭐ ＋ 🌙 ＝ 9"
    ],
    "visuals": [
      {
        "type": "formula_builder",
        "parts": [
          "⭐",
          "＋",
          "⭐",
          "＝",
          "10"
        ],
        "labels": [
          "一樣",
          "",
          "一樣",
          "",
          "共 10"
        ]
      }
    ],
    "options": [
      "4",
      "5",
      "9"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 兩個一樣的 ⭐ 加起來是 10：5 ＋ 5 ＝ 10，所以 ⭐ ＝ 5。",
      "② 把 ⭐ ＝ 5 放進第二句：5 ＋ 🌙 ＝ 9。",
      "③ 5 再加上 4 就是 9（5 ＋ 4 ＝ 9），所以 🌙 ＝ 4！"
    ],
    "parentTip": "問孩子「幾加幾剛好是 10 又要兩個數字一樣？」建立雙倍數感。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.LOG-S5-32",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "甲、乙兩個袋子原本裝的彈珠一樣多。甲袋又放進 2 顆，乙袋又放進 6 顆，哪一袋現在的彈珠比較多？",
    "keywordsHighlight": [
      "原本",
      "一樣多",
      "比較多"
    ],
    "visuals": [],
    "options": [
      "甲袋比較多",
      "乙袋比較多",
      "兩袋一樣多"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 6
    },
    "steps3": [
      "① 兩袋原本起點一樣多，不用管原本有幾顆。",
      "② 甲袋只多放進 2 顆，乙袋多放進 6 顆（6 ＞ 2）。",
      "③ 放進越多、全部就越多，所以乙袋現在比較多！"
    ],
    "parentTip": "不需要假設原本有幾顆，這題在訓練孩子「同起點比增量」的數感。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.LOG-S5-33",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "formula_build",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "已知 🍎 ＋ 🍎 ＝ 4，而且 🍊 ＋ 🍊 ＝ 6。想一想 🍎 和 🍊 各是多少，再用積木拼出「🍎 ＋ 🍊 ＝ ？」的算式！",
    "keywordsHighlight": [
      "🍎 ＋ 🍎 ＝ 4",
      "🍊 ＋ 🍊 ＝ 6"
    ],
    "visuals": [],
    "answer": "2+3=5",
    "check": {
      "kind": "add",
      "a": 2,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 因為 2 ＋ 2 ＝ 4，所以 🍎 ＝ 2；因為 3 ＋ 3 ＝ 6，所以 🍊 ＝ 3。",
      "② 把水果換成數字：🍎 ＋ 🍊 就是 2 ＋ 3。",
      "③ 2 ＋ 3 ＝ 5，用積木拼成 2 ＋ 3 ＝ 5！"
    ],
    "parentTip": "先找出兩個水果各自代表幾，再拼成加法算式，兩關破譯超有成就感！",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.CMP-S5-34",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "tap_select",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "△ 代表同一個數字。請點選下面所有一定「比 △ ＋ 4 還要大」的算式！（可選多個）",
    "keywordsHighlight": [
      "比 △ ＋ 4 還要大"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "△ ＋ 0"
      },
      {
        "id": "1",
        "label": "△ ＋ 5"
      },
      {
        "id": "2",
        "label": "△ ＋ 4"
      },
      {
        "id": "3",
        "label": "△ ＋ 6"
      },
      {
        "id": "4",
        "label": "△ ＋ 2"
      }
    ],
    "answer": [
      "1",
      "3"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 每個算式都有 △，只要比較後面加上去的數字誰比 4 大就好！",
      "② 5 和 6 都比 4 大；加上 4 是一樣大、加上 0 或 2 都比較小。",
      "③ 所以要點選 △ ＋ 5 和 △ ＋ 6 這兩張！"
    ],
    "parentTip": "可以試著把 △ 想成 1 或 2 算算看，孩子就會發現真的不用算也比得出來。",
    "answerSource": "self_verified"
  },
  {
    "id": "U7-ADD.MTH-S5-35",
    "unitId": "U7",
    "unitRefs": [
      "U7"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "拆數小達人！把左右兩邊合起來一樣大的算式連在一起。",
    "keywordsHighlight": [
      "一樣大",
      "連在一起"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "2 ＋ 8"
        },
        {
          "id": "l2",
          "label": "3 ＋ 6"
        },
        {
          "id": "l3",
          "label": "1 ＋ 7"
        },
        {
          "id": "l4",
          "label": "0 ＋ 6"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "4 ＋ 5"
        },
        {
          "id": "r2",
          "label": "3 ＋ 3"
        },
        {
          "id": "r3",
          "label": "5 ＋ 5"
        },
        {
          "id": "r4",
          "label": "4 ＋ 4"
        }
      ]
    },
    "answer": {
      "l1": "r3",
      "l2": "r1",
      "l3": "r4",
      "l4": "r2"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 算出左邊：2＋8＝10、3＋6＝9、1＋7＝8、0＋6＝6。",
      "② 右邊正好是雙胞胎或好朋友：5＋5＝10、4＋5＝9、4＋4＝8、3＋3＝6。",
      "③ 10 連 10、9 連 9、8 連 8、6 連 6！"
    ],
    "parentTip": "右邊都是經典倍數與相鄰數（3+3, 4+4, 4+5, 5+5），能順便練心算速度。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.TAK-S1-01",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "盤子裡有 8 顆蘋果，弟弟吃掉 3 顆，盤子裡還剩下幾顆蘋果？",
    "keywordsHighlight": [
      "吃掉",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 3,
        "topLabel": "原本 8 顆",
        "bottomLabel": "吃掉 3 顆"
      }
    ],
    "options": [
      "4 顆",
      "5 顆",
      "6 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 「吃掉」就是拿走，要用減法（－）。",
      "② 8 顆蘋果劃掉 3 顆，數剩下的：1、2、3、4、5。",
      "③ 8 － 3 ＝ 5，還剩下 5 顆蘋果。"
    ],
    "parentTip": "請孩子真的在紙上畫 8 個○，再劃掉 3 個，數一數沒被劃掉的有幾個。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.TAK-S1-02",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "樹上有 9 隻小鳥，飛走了 4 隻，樹上還剩下幾隻小鳥？請用積木拼出算式。",
    "keywordsHighlight": [
      "飛走",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 9,
        "take": 4,
        "topLabel": "原本 9 隻",
        "bottomLabel": "飛走 4 隻"
      }
    ],
    "answer": "9-4=5",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 4,
      "expected": 5
    },
    "steps3": [
      "① 「飛走」表示變少了，要用減法。",
      "② 原本 9 隻，拿走 4 隻，剩下 5 隻。",
      "③ 算式拼成 9 － 4 ＝ 5，樹上還剩 5 隻小鳥。"
    ],
    "parentTip": "強調「原本的數」放在最前面，被拿走的數放在減號後面。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.CMP-S1-03",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "排一排，紅球有 7 顆，藍球有 4 顆，紅球比藍球多幾顆？",
    "keywordsHighlight": [
      "比",
      "多幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 4,
        "topLabel": "紅球 7 顆",
        "bottomLabel": "藍球 4 顆"
      }
    ],
    "options": [
      "2 顆",
      "3 顆",
      "4 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 4,
      "expected": 3
    },
    "steps3": [
      "① 紅球和藍球一個對一個排隊，多出來的就是差。",
      "② 藍球 4 顆都有配對，紅球多出 3 顆沒有配對。",
      "③ 7 － 4 ＝ 3，紅球比藍球多 3 顆。"
    ],
    "parentTip": "請孩子用手指把上下兩排一個一個連起來，看看哪一排有多出來的。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.CMP-S1-04",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "盤子裡有 6 顆蘋果和 2 顆橘子，蘋果比橘子多幾顆？請用積木拼出算式。",
    "keywordsHighlight": [
      "比",
      "多幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 6,
        "bottomCount": 2,
        "topLabel": "蘋果 6 顆",
        "bottomLabel": "橘子 2 顆"
      }
    ],
    "answer": "6-2=4",
    "check": {
      "kind": "cmp_diff",
      "a": 6,
      "b": 2,
      "expected": 4
    },
    "steps3": [
      "① 比多少，要用大數減小數。",
      "② 蘋果 6 顆、橘子 2 顆，一個對一個配對，蘋果多出 4 顆。",
      "③ 算式拼成 6 － 2 ＝ 4，蘋果比橘子多 4 顆。"
    ],
    "parentTip": "提醒孩子：比多比少時，大的數字一定放在減號前面。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ZER-S1-05",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "盤子裡有 5 片餅乾，小熊一片都沒有吃，盤子裡還剩下幾片餅乾？",
    "keywordsHighlight": [
      "沒有吃",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 5,
        "take": 0,
        "topLabel": "原本 5 片",
        "bottomLabel": "吃掉 0 片"
      }
    ],
    "options": [
      "0 片",
      "4 片",
      "5 片"
    ],
    "answer": 2,
    "check": {
      "kind": "sub",
      "a": 5,
      "b": 0,
      "expected": 5
    },
    "steps3": [
      "① 「沒有吃」就是吃掉 0 片。",
      "② 一片都沒拿走，餅乾還是原來那麼多。",
      "③ 5 － 0 ＝ 5，還剩下 5 片餅乾。"
    ],
    "parentTip": "拿真的小物品示範：什麼都沒拿走，數量就不會改變。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ZER-S2-06",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小美有 6 顆糖果，全部都吃光了，還剩下幾顆糖果？請用積木拼出算式。",
    "keywordsHighlight": [
      "全部",
      "吃光",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 6,
        "take": 6,
        "topLabel": "原本 6 顆",
        "bottomLabel": "吃光 6 顆"
      }
    ],
    "answer": "6-6=0",
    "check": {
      "kind": "sub",
      "a": 6,
      "b": 6,
      "expected": 0
    },
    "steps3": [
      "① 「全部吃光」表示 6 顆都拿走了。",
      "② 6 顆都拿走，什麼都沒有剩下，剩 0 顆。",
      "③ 算式拼成 6 － 6 ＝ 0，還剩下 0 顆糖果。"
    ],
    "parentTip": "同樣的數字相減，答案就是 0，可以用空盤子讓孩子看見。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.TAK-S1-07",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "氣球有 7 個，飛走了 2 個，先在紙上畫 7 個○，再劃掉 2 個，寫出減法算式算算看剩下幾個？",
    "keywordsHighlight": [
      "飛走",
      "剩下"
    ],
    "visuals": [],
    "answer": "7-2=5",
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 先畫 7 個○ 代表 7 個氣球。",
      "② 劃掉 2 個○，再數沒劃掉的：1、2、3、4、5。",
      "③ 算式寫成 7 － 2 ＝ 5，還剩 5 個氣球。"
    ],
    "parentTip": "請孩子劃掉的時候一邊數「1、2」，才不會多劃或少劃。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.CMP-S2-08",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小美有 5 張貼紙，小華有 9 張貼紙，小美比小華少幾張？",
    "keywordsHighlight": [
      "比",
      "少幾張"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 5,
        "bottomCount": 9,
        "topLabel": "小美 5 張",
        "bottomLabel": "小華 9 張"
      }
    ],
    "options": [
      "3 張",
      "4 張",
      "5 張"
    ],
    "answer": 1,
    "check": {
      "kind": "cmp_diff",
      "a": 9,
      "b": 5,
      "expected": 4
    },
    "steps3": [
      "① 比較多少，要用大數 9 減小數 5。",
      "② 一個對一個配對，小華多出 4 張，所以小美少 4 張。",
      "③ 9 － 5 ＝ 4，小美比小華少 4 張。"
    ],
    "parentTip": "「少幾張」也是算差多少，不能寫成 5 － 9，要大數在前面。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.TAK-S2-09",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小新有 10 顆糖，送給妹妹 6 顆，小新還剩下幾顆糖？",
    "keywordsHighlight": [
      "送給",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 6,
        "topLabel": "原本 10 顆",
        "bottomLabel": "送出 6 顆"
      }
    ],
    "options": [
      "3 顆",
      "4 顆",
      "6 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 6,
      "expected": 4
    },
    "steps3": [
      "① 「送給別人」糖會變少，要用減法。",
      "② 10 顆送走 6 顆，數剩下的：1、2、3、4。",
      "③ 10 － 6 ＝ 4，小新還剩下 4 顆糖。"
    ],
    "parentTip": "可以搭配「10 可以拆成 6 和 4」的拆數概念，一起複習。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.CMP-S2-10",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "草地上有 8 隻貓和 5 隻狗，先畫 ○ 一個對一個排隊，再寫出算式算算看貓比狗多幾隻？",
    "keywordsHighlight": [
      "比",
      "多幾隻"
    ],
    "visuals": [],
    "answer": "8-5=3",
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 5,
      "expected": 3
    },
    "steps3": [
      "① 上排畫 8 個○ 代表貓，下排畫 5 個○ 代表狗，上下對齊。",
      "② 狗都配對完了，貓多出 3 個沒有配對。",
      "③ 算式寫成 8 － 5 ＝ 3，貓比狗多 3 隻。"
    ],
    "parentTip": "請孩子把上下兩排的○用線連起來，沒連到的就是「多出來」的。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.MTH-S2-11",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "動手連連看！把左右兩邊答案一樣的減法算式連成一對。",
    "keywordsHighlight": [
      "連連看",
      "答案一樣"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "9 － 4"
        },
        {
          "id": "l2",
          "label": "7 － 7"
        },
        {
          "id": "l3",
          "label": "8 － 0"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "10 － 2"
        },
        {
          "id": "r2",
          "label": "6 － 1"
        },
        {
          "id": "r3",
          "label": "3 － 3"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先算左邊：9－4＝5、7－7＝0、8－0＝8。",
      "② 再算右邊：6－1＝5、3－3＝0、10－2＝8。",
      "③ 把答案都是 5、0、8 的牌子連在一起就對了！"
    ],
    "parentTip": "請孩子先把每個算式的答案寫在旁邊，再連線，不容易連錯。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.MTH-S2-12",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請點選下面所有「答案是 3」的減法算式牌子！（可選多個）",
    "keywordsHighlight": [
      "答案是 3"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "7 － 4"
      },
      {
        "id": "1",
        "label": "9 － 5"
      },
      {
        "id": "2",
        "label": "6 － 3"
      },
      {
        "id": "3",
        "label": "10 － 7"
      },
      {
        "id": "4",
        "label": "5 － 1"
      }
    ],
    "answer": [
      "0",
      "2",
      "3"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 一個一個算：7－4＝3、9－5＝4、6－3＝3、10－7＝3、5－1＝4。",
      "② 找出算出來等於 3 的算式。",
      "③ 所以要點選 7－4、6－3 和 10－7 這三張牌子！"
    ],
    "parentTip": "讓孩子一張一張唸出算式並說答案，練習 3 的各種減法來源。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.INF-S3-13",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "桌上有果汁 4 瓶、紅茶 2 瓶、牛奶 6 瓶，果汁比牛奶少幾瓶？",
    "keywordsHighlight": [
      "果汁",
      "牛奶",
      "少幾瓶"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 4,
        "bottomCount": 6,
        "topLabel": "果汁 4 瓶",
        "bottomLabel": "牛奶 6 瓶"
      }
    ],
    "options": [
      "2 瓶",
      "4 瓶",
      "6 瓶"
    ],
    "answer": 0,
    "check": {
      "kind": "cmp_diff",
      "a": 6,
      "b": 4,
      "expected": 2
    },
    "steps3": [
      "① 先圈出題目問誰：只問「果汁」和「牛奶」，紅茶不用看。",
      "② 牛奶 6 瓶比較多，果汁 4 瓶，大數 6 減小數 4。",
      "③ 6 － 4 ＝ 2，果汁比牛奶少 2 瓶。"
    ],
    "parentTip": "訓練孩子先圈出問題問的兩樣東西，把沒問到的紅茶劃掉不看。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.REV-S3-14",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小桃有 3 張卡片，小新有 8 張卡片，小桃比小新少幾張？請用積木拼出算式。",
    "keywordsHighlight": [
      "小桃",
      "比",
      "少幾張"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 3,
        "bottomCount": 8,
        "topLabel": "小桃 3 張",
        "bottomLabel": "小新 8 張"
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 小桃的 3 比較小，但比少多少還是用大數減小數。",
      "② 小新 8 張減去小桃 3 張，差 5 張。",
      "③ 算式要拼成 8 － 3 ＝ 5，小桃比小新少 5 張。"
    ],
    "parentTip": "陷阱：句子先說小桃，但算式不是 3 － 8，要把大數 8 放前面。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ZER-S3-15",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "盤子裡有 7 個布丁，小熊沒有吃，盤子裡還剩下幾個布丁？",
    "keywordsHighlight": [
      "沒有吃",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 7,
        "take": 0,
        "topLabel": "原本 7 個",
        "bottomLabel": "吃掉 0 個"
      }
    ],
    "options": [
      "0 個",
      "6 個",
      "7 個"
    ],
    "answer": 2,
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 0,
      "expected": 7
    },
    "steps3": [
      "① 「沒有吃」就是吃掉 0 個，不是剩 0 個。",
      "② 一個都沒拿走，布丁還是 7 個。",
      "③ 7 － 0 ＝ 7，還剩下 7 個布丁。"
    ],
    "parentTip": "常見錯誤是看到「沒有」就答 0，請孩子分清是「吃了 0 個」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.REV-S3-16",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "哥哥有 9 顆彈珠，弟弟有 4 顆彈珠，弟弟比哥哥少幾顆？",
    "keywordsHighlight": [
      "弟弟",
      "比",
      "少幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 9,
        "bottomCount": 4,
        "topLabel": "哥哥 9 顆",
        "bottomLabel": "弟弟 4 顆"
      }
    ],
    "options": [
      "4 顆",
      "5 顆",
      "6 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "cmp_diff",
      "a": 9,
      "b": 4,
      "expected": 5
    },
    "steps3": [
      "① 要比誰少多少，一個對一個排隊找多出來的。",
      "② 哥哥 9 顆，弟弟 4 顆，哥哥多出 5 顆。",
      "③ 9 － 4 ＝ 5，弟弟比哥哥少 5 顆。"
    ],
    "parentTip": "「少」不是看到就用 4 減 9，永遠把大數放前面再減。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.BIG-S3-17",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "10 － 3 和 10 － 7，哪一個的答案比較小？（不用全部算出來，想一想拿走越多會怎樣）",
    "keywordsHighlight": [
      "拿走越多",
      "答案比較小"
    ],
    "visuals": [],
    "options": [
      "10 － 3",
      "10 － 7",
      "一樣大"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 都是從 10 拿走，拿走 7 比拿走 3 多很多。",
      "② 拿走越多，剩下越少，所以 10－7 比較小。",
      "③ 驗算：10－3＝7、10－7＝3，答案比較小的是 10－7。"
    ],
    "parentTip": "規律：被減數一樣時，減數越大，答案越小，可以不用全部算就比大小。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.INF-S4-18",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "草地上有 3 隻羊、7 隻牛、5 隻雞，牛比羊多幾隻？",
    "keywordsHighlight": [
      "牛",
      "羊",
      "多幾隻"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 3,
        "topLabel": "牛 7 隻",
        "bottomLabel": "羊 3 隻"
      }
    ],
    "options": [
      "2 隻",
      "4 隻",
      "5 隻"
    ],
    "answer": 1,
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 3,
      "expected": 4
    },
    "steps3": [
      "① 題目只問「牛」和「羊」，雞的 5 隻是多餘資訊，劃掉不看。",
      "② 牛 7 隻比羊 3 隻多，大數 7 減小數 3。",
      "③ 7 － 3 ＝ 4，牛比羊多 4 隻。"
    ],
    "parentTip": "先圈出題目最後問誰，沒問到的東西（雞）就不要拿來計算。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.INF-S3-19",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "桌上有 5 顆糖、3 塊餅乾、8 顆巧克力，巧克力比糖多幾顆？請用積木拼出算式。",
    "keywordsHighlight": [
      "巧克力",
      "糖",
      "多幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 8,
        "bottomCount": 5,
        "topLabel": "巧克力 8 顆",
        "bottomLabel": "糖 5 顆"
      }
    ],
    "answer": "8-5=3",
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 5,
      "expected": 3
    },
    "steps3": [
      "① 只比「巧克力」和「糖」，餅乾 3 塊不用算。",
      "② 巧克力 8 顆比糖 5 顆多，大數 8 減小數 5。",
      "③ 算式拼成 8 － 5 ＝ 3，巧克力比糖多 3 顆。"
    ],
    "parentTip": "請孩子先把不相關的「餅乾」劃掉，再開始排積木。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.REV-S4-20",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小桃有 4 張貼紙，小新有 10 張貼紙，小桃比小新少幾張？請用積木拼出算式。",
    "keywordsHighlight": [
      "小桃",
      "比",
      "少幾張"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 4,
        "bottomCount": 10,
        "topLabel": "小桃 4 張",
        "bottomLabel": "小新 10 張"
      }
    ],
    "answer": "10-4=6",
    "check": {
      "kind": "cmp_diff",
      "a": 10,
      "b": 4,
      "expected": 6
    },
    "steps3": [
      "① 問小桃比小新少，但算式還是大數減小數。",
      "② 小新 10 張，小桃 4 張，一個對一個配對，差 6 張。",
      "③ 算式要拼成 10 － 4 ＝ 6，小桃比小新少 6 張。"
    ],
    "parentTip": "提醒孩子：句子的順序不等於算式的順序，先找出誰比較大。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ZER-S4-21",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "公車上有 10 個人，到站後全部的人都下車了，公車上還剩下幾個人？請用積木拼出算式。",
    "keywordsHighlight": [
      "全部",
      "下車",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 10,
        "topLabel": "原本 10 人",
        "bottomLabel": "下車 10 人"
      }
    ],
    "answer": "10-10=0",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 10,
      "expected": 0
    },
    "steps3": [
      "① 「全部的人下車」表示 10 個人都離開了。",
      "② 10 個人都拿走，一個也不剩，剩 0 個。",
      "③ 算式拼成 10 － 10 ＝ 0，公車上還剩下 0 個人。"
    ],
    "parentTip": "一樣的數字相減就是 0，幫孩子連結「全部拿光」的生活情境。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ZER-S3-22",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "請點選下面所有「答案是 0」的減法算式牌子！（可選多個）",
    "keywordsHighlight": [
      "答案是 0"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "5 － 5"
      },
      {
        "id": "1",
        "label": "6 － 0"
      },
      {
        "id": "2",
        "label": "9 － 9"
      },
      {
        "id": "3",
        "label": "0 － 0"
      },
      {
        "id": "4",
        "label": "8 － 1"
      }
    ],
    "answer": [
      "0",
      "2",
      "3"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 一個一個算：5－5＝0、6－0＝6、9－9＝0、0－0＝0、8－1＝7。",
      "② 找出算出來等於 0 的算式。",
      "③ 所以要點選 5－5、9－9 和 0－0 這三張牌子！"
    ],
    "parentTip": "小心 6－0 不是 0：減 0 是「沒有拿走」，答案還是原本的數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.BIG-S4-23",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "從 8 開始拿走一些，請點選所有「剩下比 5 還要多」的算式牌子！（可選多個）",
    "keywordsHighlight": [
      "8",
      "剩下比 5 多"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "8 － 1"
      },
      {
        "id": "1",
        "label": "8 － 5"
      },
      {
        "id": "2",
        "label": "8 － 2"
      },
      {
        "id": "3",
        "label": "8 － 7"
      },
      {
        "id": "4",
        "label": "8 － 4"
      }
    ],
    "answer": [
      "0",
      "2"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 算出每一張：8－1＝7、8－5＝3、8－2＝6、8－7＝1、8－4＝4。",
      "② 找出答案比 5 大的：7 和 6。",
      "③ 所以要點選 8－1 和 8－2，拿走越少剩下越多！"
    ],
    "parentTip": "引導孩子觀察：被減數一樣，減數越小，剩下的越多。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.REV-S4-24",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "match_pairs",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "把左邊的題目，連到右邊正確的算式！",
    "keywordsHighlight": [
      "連到",
      "正確的算式"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "小桃 3 張、小新 8 張，小桃比小新少幾張"
        },
        {
          "id": "l2",
          "label": "有 6 顆糖，全部吃光，剩幾顆"
        },
        {
          "id": "l3",
          "label": "有 5 顆糖，沒有吃，剩幾顆"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "5 － 0"
        },
        {
          "id": "r2",
          "label": "8 － 3"
        },
        {
          "id": "r3",
          "label": "6 － 6"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 第一題小桃 3 張、小新 8 張，比少也是大數減小數，要選 8－3。",
      "② 第二題 6 顆全部吃光是 6－6；第三題沒有吃是 5－0。",
      "③ 把每題連到正確的算式就完成了。"
    ],
    "parentTip": "請孩子先圈出題目裡的數字，再判斷是「拿走」「全部拿光」或「沒有拿」。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.TAK-S4-25",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "handdraw",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "池塘裡有 9 隻鴨子，游走了 3 隻，先畫 9 個○，再劃掉 3 個，寫出算式算算看還剩下幾隻鴨子？",
    "keywordsHighlight": [
      "游走",
      "剩下"
    ],
    "visuals": [],
    "answer": "9-3=6",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 3,
      "expected": 6
    },
    "steps3": [
      "① 先畫 9 個○ 代表 9 隻鴨子。",
      "② 劃掉 3 個○，沒被劃掉的數一數：1、2、3、4、5、6。",
      "③ 算式寫成 9 － 3 ＝ 6，還剩下 6 隻鴨子。"
    ],
    "parentTip": "劃掉的符號要清楚，並請孩子把「沒被劃掉的」重新數一次檢查。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.EQL-S4-26",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小新有 9 顆糖，小美有 5 顆糖，小新要給小美幾顆，兩個人的糖才會一樣多？",
    "keywordsHighlight": [
      "給",
      "一樣多"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 9,
        "bottomCount": 5,
        "topLabel": "小新 9 顆",
        "bottomLabel": "小美 5 顆"
      }
    ],
    "options": [
      "1 顆",
      "2 顆",
      "4 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 先算差多少：9－5＝4，小新比小美多 4 顆。",
      "② 多出來的 4 顆要平分，一人一半，各 2 顆。",
      "③ 小新給小美 2 顆，兩人都是 7 顆，一樣多。"
    ],
    "parentTip": "移多補少：差的一半就是要移過去的數量，可以用積木實際移動看看。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.BAL-S5-27",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "袋子裡有一些糖，拿走 3 顆後還剩下 5 顆，袋子裡原本有幾顆糖？",
    "keywordsHighlight": [
      "拿走",
      "還剩下",
      "原本"
    ],
    "visuals": [],
    "options": [
      "2 顆",
      "8 顆",
      "9 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 倒過來想：剩下的 5 顆，加上拿走的 3 顆，就是原本的。",
      "② 5 ＋ 3 ＝ 8。",
      "③ 驗算：8 － 3 ＝ 5，原本有 8 顆糖。"
    ],
    "parentTip": "逆推像天平：拿走的放回去，天平就會回到原本一樣重。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.BIG-S4-28",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "9 － 2、9 － 6、9 － 4，哪一個的答案最小？（不用全部算，想一想誰拿走最多）",
    "keywordsHighlight": [
      "答案最小",
      "拿走最多"
    ],
    "visuals": [],
    "options": [
      "9 － 2",
      "9 － 6",
      "9 － 4"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 三個都從 9 拿走，拿走 6 最多。",
      "② 拿走越多，剩下越少，所以 9－6 最小。",
      "③ 驗算：9－2＝7、9－6＝3、9－4＝5，最小的是 9－6＝3。"
    ],
    "parentTip": "不必每題都算，先比減數大小就能判斷剩下誰最少。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ORD-S5-29",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "10 個小朋友排成一排，小美前面有 6 個人，小美後面有幾個人？（小美自己也要算）",
    "keywordsHighlight": [
      "前面",
      "後面",
      "自己"
    ],
    "visuals": [],
    "options": [
      "3 人",
      "4 人",
      "6 人"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 全部 10 人，前面 6 人，小美自己也是 1 人，要先扣掉。",
      "② 10 － 6 ＝ 4，剩下的 4 人裡有小美自己，再扣掉 1：4 － 1 ＝ 3。",
      "③ 小美後面有 3 個人。"
    ],
    "parentTip": "排隊題最容易漏掉「自己」，請孩子畫 10 個○，把小美圈起來再數。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.SPL-S4-30",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "10 可以拆成 4 和 6，如果 10 顆糖先拿走 4 顆，還剩下幾顆？請用積木拼出算式。",
    "keywordsHighlight": [
      "拆成",
      "拿走",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 4,
        "topLabel": "原本 10 顆",
        "bottomLabel": "拿走 4 顆"
      }
    ],
    "answer": "10-4=6",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 4,
      "expected": 6
    },
    "steps3": [
      "① 10 可以拆成 4 和 6，拿走其中一份，剩下另外一份。",
      "② 拿走 4，剩下的就是 6。",
      "③ 算式拼成 10 － 4 ＝ 6，還剩下 6 顆糖。"
    ],
    "parentTip": "用「湊十」的拆數想法做減法：10 拆成兩份，拿走一份剩另一份。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.BAL-S5-31",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小新有 7 張貼紙，比小桃多 3 張，小桃有幾張貼紙？請用積木拼出算式。",
    "keywordsHighlight": [
      "比",
      "多 3 張",
      "小桃有幾張"
    ],
    "visuals": [],
    "answer": "7-3=4",
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 3,
      "expected": 4
    },
    "steps3": [
      "① 小新比小桃多 3 張，小桃就是小新少掉那 3 張。",
      "② 小新 7 張拿掉多出來的 3 張，剩 4 張。",
      "③ 算式拼成 7 － 3 ＝ 4，小桃有 4 張貼紙。"
    ],
    "parentTip": "逆推題：「比我多 3」代表把多的 3 拿掉，就是另一個人的數量。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.MTH-S5-32",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "tap_select",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "請點選所有「答案和 9 － 4 一樣」的算式牌子！（可選多個）",
    "keywordsHighlight": [
      "答案和 9－4 一樣"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "0",
        "label": "10 － 5"
      },
      {
        "id": "1",
        "label": "8 － 3"
      },
      {
        "id": "2",
        "label": "7 － 1"
      },
      {
        "id": "3",
        "label": "6 － 2"
      },
      {
        "id": "4",
        "label": "5 － 0"
      }
    ],
    "answer": [
      "0",
      "1",
      "4"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先算 9－4＝5，再一個一個算：10－5＝5、8－3＝5、7－1＝6、6－2＝4、5－0＝5。",
      "② 找出答案也是 5 的算式。",
      "③ 所以要點選 10－5、8－3 和 5－0 這三張牌子！"
    ],
    "parentTip": "同樣的答案可以有很多種算式，找規律：兩個數同時少 1，差不變。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.MTH-S5-33",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "湊十拆數連連看！把左邊的算式連到右邊正確的答案。",
    "keywordsHighlight": [
      "湊十",
      "連到",
      "正確的答案"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "10 － 7"
        },
        {
          "id": "l2",
          "label": "10 － 2"
        },
        {
          "id": "l3",
          "label": "10 － 5"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "答案是 5"
        },
        {
          "id": "r2",
          "label": "答案是 3"
        },
        {
          "id": "r3",
          "label": "答案是 8"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 算左邊：10－7＝3、10－2＝8、10－5＝5。",
      "② 想一想 10 的拆法：7 和 3、2 和 8、5 和 5。",
      "③ 把算式連到 3、8、5 的牌子上。"
    ],
    "parentTip": "10 的拆數（1 和 9、2 和 8…）熟了，10 以內減法就會又快又準。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ORD-S4-34",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "order_sort",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "4 張算式牌，請依照「答案從最小到最大」點選 1 → 2 → 3 → 4 排好順序。",
    "keywordsHighlight": [
      "答案",
      "從最小到最大"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "c",
        "label": "10 － 4"
      },
      {
        "id": "a",
        "label": "7 － 7"
      },
      {
        "id": "d",
        "label": "9 － 2"
      },
      {
        "id": "b",
        "label": "8 － 6"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先算每一張：9－2＝7、8－6＝2、10－4＝6、7－7＝0。",
      "② 把答案 0、2、6、7 由小排到大。",
      "③ 順序是 7－7、8－6、10－4、9－2。"
    ],
    "parentTip": "請孩子先把每個算式的答案寫在牌子下面，再排序。",
    "answerSource": "self_verified"
  },
  {
    "id": "U8-SUB.ORD-S5-35",
    "unitId": "U8",
    "unitRefs": [
      "U8"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "order_sort",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "4 張算式牌都是從 10 開始減，請依照「答案從最大到最小」點選 1 → 2 → 3 → 4 排好順序。",
    "keywordsHighlight": [
      "從 10 開始",
      "答案從最大到最小"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "c",
        "label": "10 － 8"
      },
      {
        "id": "a",
        "label": "10 － 1"
      },
      {
        "id": "d",
        "label": "10 － 5"
      },
      {
        "id": "b",
        "label": "10 － 3"
      }
    ],
    "answer": [
      "a",
      "b",
      "d",
      "c"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先算每一張：10－8＝2、10－1＝9、10－5＝5、10－3＝7。",
      "② 把答案 9、7、5、2 由大排到小。",
      "③ 順序是 10－1、10－3、10－5、10－8，減數越小剩下越多。"
    ],
    "parentTip": "發現規律：被減數相同，減數越小答案越大，排序時不用全部算也能猜。",
    "answerSource": "self_verified"
  },
  {
    "id": "U9-CLK.DUR-S1-01",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "「上課」和「下課」，哪一個花的時間比較長？",
    "keywordsHighlight": [
      "哪一個",
      "比較長"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 這題要比「哪一個比較長」，先想想兩件事各做多久。",
      "② 下課只是休息一小段，上課要坐著聽好久。",
      "③ 所以「上課」花的時間比較長。"
    ],
    "parentTip": "用家裡的事情舉例：「看一集卡通」和「眨一下眼睛」，讓孩子感覺時間長短。",
    "answerSource": "self_verified",
    "options": [
      "上課",
      "下課",
      "一樣長"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.DUR-S1-02",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小明「洗臉」和「洗澡」，哪一個花的時間比較久？",
    "keywordsHighlight": [
      "洗臉",
      "洗澡",
      "比較久"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 洗臉只要洗臉蛋，很快就結束了。",
      "② 洗澡要從頭洗到腳，還要沖水、擦乾。",
      "③ 所以「洗澡」花的時間比較久。"
    ],
    "parentTip": "洗澡時可以請孩子感受：洗臉和洗澡，哪一個比較快結束？",
    "answerSource": "self_verified",
    "options": [
      "洗臉",
      "洗澡",
      "一樣久"
    ],
    "answer": 1
  },
  {
    "id": "U9-CLK.ORD-S1-03",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小明的一天，請依照「早上 → 中午 → 下午 → 晚上」的先後，點選 1 → 2 → 3 → 4。",
    "keywordsHighlight": [
      "早上",
      "中午",
      "下午",
      "晚上"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 一天的順序是：早上 → 中午 → 下午 → 晚上。",
      "② 起床刷牙在早上（1），吃午餐在中午（2）。",
      "③ 放學去公園玩在下午（3），洗澡睡覺在晚上（4）。"
    ],
    "parentTip": "請孩子說說自己今天的一天，先做什麼、再做什麼，練習用「早上、中午、下午、晚上」說話。",
    "answerSource": "self_verified",
    "orderItems": [
      {
        "id": "c",
        "label": "🛝 下午：放學去公園玩"
      },
      {
        "id": "a",
        "label": "🌅 早上：起床刷牙"
      },
      {
        "id": "d",
        "label": "🌙 晚上：洗澡睡覺"
      },
      {
        "id": "b",
        "label": "🍱 中午：吃營養午餐"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ]
  },
  {
    "id": "U9-CLK.PAR-S1-04",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "長針走一圈是「一小時」，長針走半圈是「半小時」，哪一個時間比較久？",
    "keywordsHighlight": [
      "一小時",
      "半小時",
      "比較久"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 長針走一整圈，就是一小時。",
      "② 長針只走半圈，就是半小時，只走了一半。",
      "③ 一整圈比半圈多，所以「一小時」比較久。"
    ],
    "parentTip": "拿一個圓形餅乾，整個是一小時，咬掉一半就是半小時，讓孩子比一比。",
    "answerSource": "self_verified",
    "options": [
      "半小時",
      "一小時",
      "一樣久"
    ],
    "answer": 1
  },
  {
    "id": "U9-CLK.PAR-S1-05",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "鐘面上的針會怎麼走？",
    "keywordsHighlight": [
      "怎麼走"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 看看鐘面上的數字：1、2、3、4……一路變大。",
      "② 指針就是照著 1 → 2 → 3 的方向走。",
      "③ 這個方向叫做「順時針」。"
    ],
    "parentTip": "用手指在鐘面上從 12 往 1、2、3 畫圈，讓孩子記住這個方向。",
    "answerSource": "self_verified",
    "options": [
      "從 1 走向 2、3、4（順時針）",
      "從 12 走向 11、10、9",
      "會在原地跳來跳去"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.EXA-S1-06",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看一看鐘，現在是幾點鐘？",
    "keywordsHighlight": [
      "幾點鐘"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 0
    },
    "steps3": [
      "① 長針指著 12，就是「整點」。",
      "② 短針指著 3。",
      "③ 長針指 12、短針指 3，就是 3 點鐘。"
    ],
    "parentTip": "先問孩子「長針在哪裡？」再問「短針在哪裡？」，兩步驟看完再回答。",
    "answerSource": "self_verified",
    "options": [
      "3 點鐘",
      "6 點鐘",
      "12 點鐘"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.PAR-S2-07",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "點選全部「正確」的說法：",
    "keywordsHighlight": [
      "正確"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 又長又細的針是長針，它的名字叫「分針」。",
      "② 又短又粗的針是短針，它的名字叫「時針」。",
      "③ 鐘面上的數字只有 1 到 12，所以對的是 a 和 b。"
    ],
    "parentTip": "口訣：「長針是分針，短針是時針」，請孩子指著鐘面唸三遍。",
    "answerSource": "self_verified",
    "tapItems": [
      {
        "id": "a",
        "label": "長針也叫分針",
        "emoji": "🔵"
      },
      {
        "id": "b",
        "label": "短針也叫時針",
        "emoji": "🔴"
      },
      {
        "id": "c",
        "label": "長針叫做時針",
        "emoji": "❌"
      },
      {
        "id": "d",
        "label": "鐘面上的數字是 1 到 20",
        "emoji": "❌"
      }
    ],
    "answer": [
      "a",
      "b"
    ]
  },
  {
    "id": "U9-CLK.HAF-S2-08",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看一看鐘，長針指 6，短針在 3 和 4 的中間，現在是幾點？",
    "keywordsHighlight": [
      "長針指 6",
      "短針在 3 和 4 的中間"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 3,
        "m": 30,
        "highlightRange": [
          3,
          4
        ]
      }
    ],
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 30
    },
    "steps3": [
      "① 長針指著 6，就是「半點」。",
      "② 短針走到 3 和 4 的中間，還沒走到 4。",
      "③ 還沒到 4，要讀比較小的 3，所以是 3 點半。"
    ],
    "parentTip": "口訣：短針還沒踩到下一個數字，就像還沒過生日，要算比較小的那個！",
    "answerSource": "self_verified",
    "options": [
      "3 點半",
      "4 點半",
      "6 點半"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.HAF-S2-09",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看一看鐘，現在是幾點？",
    "keywordsHighlight": [
      "幾點"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 8,
        "m": 30,
        "highlightRange": [
          8,
          9
        ]
      }
    ],
    "check": {
      "kind": "clock",
      "h": 8,
      "m": 30
    },
    "steps3": [
      "① 長針指著 6，是半點。",
      "② 短針在 8 和 9 的中間，還沒走到 9。",
      "③ 要讀比較小的 8，所以是 8 點半。"
    ],
    "parentTip": "請孩子用手指著黃色扇形區，說「短針在 8 和 9 中間」。",
    "answerSource": "self_verified",
    "options": [
      "8 點半",
      "9 點半",
      "6 點半"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.EXA-S2-10",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "連連看！把左邊的時間，連到右邊「長針和短針」的說明。",
    "keywordsHighlight": [
      "連連看",
      "長針",
      "短針"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 整點的長針都指著 12，所以右邊都一樣，要看短針。",
      "② 3 點鐘短針指 3，6 點鐘短針指 6，9 點鐘短針指 9。",
      "③ 3 點鐘連 r2，6 點鐘連 r3，9 點鐘連 r1。"
    ],
    "parentTip": "整點時，短針指幾，就是幾點鐘，請孩子用玩具鐘撥撥看。",
    "answerSource": "self_verified",
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "3 點鐘"
        },
        {
          "id": "l2",
          "label": "6 點鐘"
        },
        {
          "id": "l3",
          "label": "9 點鐘"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "長針指 12，短針指 9"
        },
        {
          "id": "r2",
          "label": "長針指 12，短針指 3"
        },
        {
          "id": "r3",
          "label": "長針指 12，短針指 6"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    }
  },
  {
    "id": "U9-CLK.DRW-S2-11",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "請在空白鐘面上畫出「5 點鐘」的指針，畫好再看答案。",
    "keywordsHighlight": [
      "畫出",
      "5 點鐘"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "blank",
        "h": 5,
        "m": 0,
        "caption": "請畫出 5 點鐘"
      }
    ],
    "check": {
      "kind": "clock",
      "h": 5,
      "m": 0
    },
    "steps3": [
      "① 整點，長針要指 12。",
      "② 5 點鐘，短針要指 5。",
      "③ 長針（藍）畫到 12，短針（紅）畫到 5。"
    ],
    "parentTip": "先畫又長的長針指 12，再畫短短的短針指 5，不要把兩根針畫成一樣長喔。",
    "answerSource": "self_verified",
    "answer": "短針指 5，長針指 12"
  },
  {
    "id": "U9-CLK.DUR-S2-12",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "textbook",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M1_DIR_ORD",
    "question": "請把下面的事，從「花的時間最短」排到「花的時間最長」，點選 1 → 2 → 3 → 4。",
    "keywordsHighlight": [
      "最短",
      "最長"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 眨一下眼睛最快，只有一下下（1）。",
      "② 洗臉比洗澡快（2），洗澡要洗全身（3）。",
      "③ 上一整天的課最久（4）。"
    ],
    "parentTip": "題目有「從短到長」，要先確認方向，才不會排反。",
    "answerSource": "self_verified",
    "orderItems": [
      {
        "id": "c",
        "label": "🛁 洗澡"
      },
      {
        "id": "d",
        "label": "🏫 上一整天的課"
      },
      {
        "id": "a",
        "label": "👁️ 眨一下眼睛"
      },
      {
        "id": "b",
        "label": "🪥 洗臉"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ]
  },
  {
    "id": "U9-CLK.HAF-S3-13",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "長針指 6，短針在 12 和 1 的中間，現在是幾點？",
    "keywordsHighlight": [
      "長針指 6",
      "12 和 1 的中間"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 12,
        "m": 30,
        "highlightRange": [
          12,
          1
        ]
      }
    ],
    "check": {
      "kind": "clock",
      "h": 12,
      "m": 30
    },
    "steps3": [
      "① 長針指 6，是半點。",
      "② 短針在 12 和 1 的中間，還沒走到 1。",
      "③ 沒走到 1，所以是 12 點半，不是 1 點半！"
    ],
    "parentTip": "12 點半最容易讀成 1 點半。提醒孩子：短針還沒踩到 1。",
    "answerSource": "self_verified",
    "options": [
      "12 點半",
      "1 點半",
      "6 點半"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.HAF-S3-14",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "長針指 6，短針在 11 和 12 的中間，現在是幾點？",
    "keywordsHighlight": [
      "長針指 6",
      "11 和 12 的中間"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 11,
        "m": 30,
        "highlightRange": [
          11,
          12
        ]
      }
    ],
    "check": {
      "kind": "clock",
      "h": 11,
      "m": 30
    },
    "steps3": [
      "① 長針指 6，是半點。",
      "② 短針在 11 和 12 的中間，還沒走到 12。",
      "③ 要讀小的那個 11，所以是 11 點半。"
    ],
    "parentTip": "再問一次孩子：「短針有踩到 12 嗎？」沒有，就讀 11。",
    "answerSource": "self_verified",
    "options": [
      "11 點半",
      "12 點半",
      "6 點半"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.HAF-S3-15",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "哪一個鐘是「4 點半」？（點選 1 個）",
    "keywordsHighlight": [
      "4 點半"
    ],
    "visuals": [],
    "check": {
      "kind": "clock",
      "h": 4,
      "m": 30
    },
    "steps3": [
      "① 4 點半，長針要指 6。",
      "② 短針要在 4 和 5 的中間。",
      "③ b 是 3 點半，d 是 5 點半，c 是 4 點鐘，只有 a 是 4 點半。"
    ],
    "parentTip": "請孩子把每一個選項的鐘，用手比一比再選。",
    "answerSource": "self_verified",
    "tapItems": [
      {
        "id": "a",
        "label": "長針指 6，短針在 4 和 5 中間",
        "emoji": "⏰"
      },
      {
        "id": "b",
        "label": "長針指 6，短針在 3 和 4 中間",
        "emoji": "⏰"
      },
      {
        "id": "c",
        "label": "長針指 12，短針指 4",
        "emoji": "⏰"
      },
      {
        "id": "d",
        "label": "長針指 6，短針在 5 和 6 中間",
        "emoji": "⏰"
      }
    ],
    "answer": "a"
  },
  {
    "id": "U9-CLK.BRK-S3-16",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "下面哪些鐘是「壞掉的鐘」？（點選全部）",
    "keywordsHighlight": [
      "壞掉的鐘"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 長針指 12 時，短針要剛好指在數字上，是整點。",
      "② 長針指 6 時，短針要在兩個數字中間，是半點。",
      "③ b 和 d 都不對，所以 b、d 是壞掉的鐘。"
    ],
    "parentTip": "口訣：長針指 12，短針要壓在數字上；長針指 6，短針要在兩數字中間。",
    "answerSource": "self_verified",
    "tapItems": [
      {
        "id": "a",
        "label": "長針指 12，短針指 5",
        "emoji": "⏰"
      },
      {
        "id": "b",
        "label": "長針指 6，短針正好指在 7 上",
        "emoji": "⏰"
      },
      {
        "id": "c",
        "label": "長針指 6，短針在 2 和 3 中間",
        "emoji": "⏰"
      },
      {
        "id": "d",
        "label": "長針指 12，短針在 8 和 9 中間",
        "emoji": "⏰"
      }
    ],
    "answer": [
      "b",
      "d"
    ]
  },
  {
    "id": "U9-CLK.BRK-S3-17",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "這個鐘的長針指 6，說好是「3 點半」，可是短針卻跑到 5 去了。這個鐘怎麼了？",
    "keywordsHighlight": [
      "3 點半",
      "短針",
      "跑到 5"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 3,
        "m": 30,
        "highlightRange": [
          3,
          4
        ],
        "isBroken": true,
        "brokenHourAngle": 150,
        "brokenMinuteAngle": 180,
        "brokenReason": "長針指 6 是半點，短針應該在 3 和 4 中間，卻跑去指 5。"
      }
    ],
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 30
    },
    "steps3": [
      "① 長針指 6，是半點，短針要在兩個數字中間。",
      "② 3 點半的短針要在 3 和 4 中間，這個鐘短針卻直直指在 5。",
      "③ 短針位置不對，所以鐘壞掉了。"
    ],
    "parentTip": "請孩子先說出「長針指 6 代表什麼」，再檢查短針是不是在兩個數字中間。",
    "answerSource": "self_verified",
    "options": [
      "壞掉了，短針應該在 3 和 4 中間",
      "沒壞，現在是 5 點半",
      "沒壞，現在是 3 點半"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.JPS-S3-18",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "長針剛走過 12 一點點（指在 1），短針剛離開 4 一點點。現在是？",
    "keywordsHighlight": [
      "剛走過 12",
      "剛離開 4"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "just_past",
        "h": 4,
        "m": 5
      }
    ],
    "check": {
      "kind": "clock",
      "h": 4,
      "m": 5
    },
    "steps3": [
      "① 長針剛過 12，只走了一點點。",
      "② 短針剛剛離開 4，還沒走遠。",
      "③ 剛過 4，所以是「4 點剛過」。"
    ],
    "parentTip": "口訣：長針剛過 12 是「剛過」，快碰到 12 是「快到」。",
    "answerSource": "self_verified",
    "options": [
      "4 點剛過",
      "快到 4 點",
      "快到 5 點"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.ALM-S3-19",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "長針快走到 12（指在 11），短針快碰到 7。現在是？",
    "keywordsHighlight": [
      "快走到 12",
      "快碰到 7"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "almost",
        "h": 6,
        "m": 55
      }
    ],
    "check": {
      "kind": "clock",
      "h": 6,
      "m": 55
    },
    "steps3": [
      "① 長針快要碰到 12，是「快到」。",
      "② 短針快要走到 7，還沒有到。",
      "③ 快到 7 點，所以是「快到 7 點」。"
    ],
    "parentTip": "請孩子想像長針要跳進 12 的家，還沒進去就是「快到」。",
    "answerSource": "self_verified",
    "options": [
      "快到 7 點",
      "6 點剛過",
      "7 點剛過"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.ALM-S4-20",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "長針指 11，短針快碰到 4。小朋友說「4 點剛過」，現在應該是？",
    "keywordsHighlight": [
      "長針指 11",
      "快碰到 4"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "almost",
        "h": 3,
        "m": 55
      }
    ],
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 55
    },
    "steps3": [
      "① 長針指 11，快走到 12 了，是「快到」。",
      "② 短針快要碰到 4，卻還沒碰到。",
      "③ 所以是「快到 4 點」，不是「4 點剛過」。"
    ],
    "parentTip": "「剛過」是長針離開 12 不久（指 1 或 2），「快到」是長針在 11 附近。",
    "answerSource": "self_verified",
    "options": [
      "4 點剛過",
      "快到 4 點",
      "3 點半"
    ],
    "answer": 1
  },
  {
    "id": "U9-CLK.JPS-S4-21",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "哪一個鐘是「10 點剛過」？（點選 1 個）",
    "keywordsHighlight": [
      "10 點剛過"
    ],
    "visuals": [],
    "check": {
      "kind": "clock",
      "h": 10,
      "m": 10
    },
    "steps3": [
      "① 「10 點剛過」：長針剛離開 12 一點點（指 1 或 2）。",
      "② 短針也剛離開 10 一點點。",
      "③ b 是快到 11 點，c 是 10 點鐘，d 是 10 點半，所以選 a。"
    ],
    "parentTip": "請孩子先找長針有沒有剛離開 12，再看短針有沒有剛離開 10。",
    "answerSource": "self_verified",
    "tapItems": [
      {
        "id": "a",
        "label": "長針指 2，短針剛離開 10",
        "emoji": "⏰"
      },
      {
        "id": "b",
        "label": "長針指 10，短針快碰到 11",
        "emoji": "⏰"
      },
      {
        "id": "c",
        "label": "長針指 12，短針指 10",
        "emoji": "⏰"
      },
      {
        "id": "d",
        "label": "長針指 6，短針在 10 和 11 中間",
        "emoji": "⏰"
      }
    ],
    "answer": "a"
  },
  {
    "id": "U9-CLK.ORD-S4-22",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "order_sort",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "把下面的時間，從「最早」排到「最晚」，點選 1 → 2 → 3 → 4。",
    "keywordsHighlight": [
      "最早",
      "最晚"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 時間順序：12 點鐘 → 12 點半 → 1 點鐘 → 1 點半。",
      "② 12 點半比 1 點鐘還早，因為短針還沒走到 1。",
      "③ 所以順序是 12 點鐘（1）、12 點半（2）、1 點鐘（3）、1 點半（4）。"
    ],
    "parentTip": "12 點半在 1 點鐘「前面」，用玩具鐘從 12 點慢慢撥到 1 點半給孩子看。",
    "answerSource": "self_verified",
    "orderItems": [
      {
        "id": "b",
        "label": "🕧 12 點半"
      },
      {
        "id": "d",
        "label": "🕜 1 點半"
      },
      {
        "id": "a",
        "label": "🕛 12 點鐘"
      },
      {
        "id": "c",
        "label": "🕐 1 點鐘"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ]
  },
  {
    "id": "U9-CLK.HAF-S3-23",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "match_pairs",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "連連看！把左邊的鐘面說明，連到右邊正確的時間。",
    "keywordsHighlight": [
      "連連看",
      "鐘面說明"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 半點要讀「短針還沒走到」的那個小數字。",
      "② 在 2 和 3 中間是 2 點半，在 12 和 1 中間是 12 點半。",
      "③ 在 6 和 7 中間是 6 點半，所以 l1→r2、l2→r3、l3→r1。"
    ],
    "parentTip": "特別注意「12 和 1 中間」是 12 點半，不是 1 點半。",
    "answerSource": "self_verified",
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "短針在 2 和 3 中間，長針指 6"
        },
        {
          "id": "l2",
          "label": "短針在 12 和 1 中間，長針指 6"
        },
        {
          "id": "l3",
          "label": "短針在 6 和 7 中間，長針指 6"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "6 點半"
        },
        {
          "id": "r2",
          "label": "2 點半"
        },
        {
          "id": "r3",
          "label": "12 點半"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    }
  },
  {
    "id": "U9-CLK.DRW-S3-24",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "handdraw",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "請在空白鐘面上畫出「4 點半」的指針，畫好再看答案。",
    "keywordsHighlight": [
      "畫出",
      "4 點半"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "blank",
        "h": 4,
        "m": 30,
        "caption": "請畫出 4 點半"
      }
    ],
    "check": {
      "kind": "clock",
      "h": 4,
      "m": 30
    },
    "steps3": [
      "① 半點，長針要指 6。",
      "② 短針要畫在 4 和 5 的正中間，不是畫在 5 上。",
      "③ 長針（藍）指 6，短針（紅）在 4 和 5 中間。"
    ],
    "parentTip": "畫完後請孩子檢查：短針有沒有碰到 5？不能碰到喔！",
    "answerSource": "self_verified",
    "answer": "短針畫在 4 和 5 的正中間，長針指 6"
  },
  {
    "id": "U9-CLK.ORD-S3-25",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "trap",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 3,
    "qType": "order_sort",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小美的一天，請依照時間先後，點選 1 → 2 → 3 → 4。",
    "keywordsHighlight": [
      "時間先後"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先看早上、中午、下午、晚上，再看幾點。",
      "② 早上 7 點半起床（1），中午 12 點鐘吃午餐（2）。",
      "③ 下午 4 點半放學回家（3），晚上 9 點鐘睡覺（4）。"
    ],
    "parentTip": "請孩子先圈出「早上、中午、下午、晚上」，再排順序，比較不會亂。",
    "answerSource": "self_verified",
    "orderItems": [
      {
        "id": "c",
        "label": "🚲 下午 4 點半放學回家"
      },
      {
        "id": "d",
        "label": "🛏️ 晚上 9 點鐘睡覺"
      },
      {
        "id": "a",
        "label": "🌅 早上 7 點半起床"
      },
      {
        "id": "b",
        "label": "🍱 中午 12 點鐘吃午餐"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ]
  },
  {
    "id": "U9-CLK.HLF-S4-26",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "現在是 11 點鐘，再過 1 小時（長針走一圈），是幾點？",
    "keywordsHighlight": [
      "11 點鐘",
      "過 1 小時"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 11,
        "m": 0
      }
    ],
    "check": {
      "kind": "clock",
      "h": 11,
      "m": 0
    },
    "steps3": [
      "① 長針走一圈是 1 小時，短針會走到下一個數字。",
      "② 11 的下一個數字是 12。",
      "③ 所以 11 點鐘過 1 小時是 12 點鐘。"
    ],
    "parentTip": "用玩具鐘撥一圈長針，讓孩子看見短針從 11 走到 12。",
    "answerSource": "self_verified",
    "options": [
      "12 點鐘",
      "11 點半",
      "1 點鐘"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.HLF-S4-27",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "連連看！長針走的圈數，和過了多久的時間。",
    "keywordsHighlight": [
      "長針",
      "圈數"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 長針走半圈，只走了一半，是半小時。",
      "② 長針走 1 圈是 1 小時，走 2 圈是 2 小時。",
      "③ l1→r2、l2→r3、l3→r1。"
    ],
    "parentTip": "圈數越多，時間越久。請孩子用手指在鐘面上畫一畫。",
    "answerSource": "self_verified",
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "長針走半圈"
        },
        {
          "id": "l2",
          "label": "長針走 1 圈"
        },
        {
          "id": "l3",
          "label": "長針走 2 圈"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "過了 2 小時"
        },
        {
          "id": "r2",
          "label": "過了半小時"
        },
        {
          "id": "r3",
          "label": "過了 1 小時"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    }
  },
  {
    "id": "U9-CLK.BRK-S4-28",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "壞鐘偵探！這個鐘想告訴我們是 4 點鐘，可是短針怪怪的，找出原因。",
    "keywordsHighlight": [
      "壞鐘偵探",
      "4 點鐘",
      "短針"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 4,
        "m": 0,
        "isBroken": true,
        "brokenHourAngle": 165,
        "brokenMinuteAngle": 0,
        "brokenReason": "長針指 12 是整點，短針應該正指 4，卻跑到 5 和 6 的中間。"
      }
    ],
    "check": {
      "kind": "clock",
      "h": 4,
      "m": 0
    },
    "steps3": [
      "① 長針指 12，是整點，短針要剛好指在數字上。",
      "② 4 點鐘的短針要指 4，這個鐘的短針卻在 5 和 6 的中間。",
      "③ 短針位置不對，這就是鐘壞掉的原因。"
    ],
    "parentTip": "請孩子當小偵探：先看長針，再推理短針「應該」在哪裡。",
    "answerSource": "self_verified",
    "options": [
      "短針跑到 5 和 6 中間了，應該指 4",
      "長針太長了",
      "數字寫反了"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.BRK-S4-29",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "壞鐘偵探！下面只有 1 個鐘是壞的，請點選它。",
    "keywordsHighlight": [
      "壞鐘偵探",
      "壞的"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① a 是 9 點半，b 是 2 點鐘，d 是快到 5 點，都沒問題。",
      "② c 的長針指 6，是半點，短針應該在兩個數字中間。",
      "③ c 的短針卻正好指在 8，所以壞掉的是 c。"
    ],
    "parentTip": "找壞鐘的訣竅：長針指 6 時，短針一定在兩個數字中間。",
    "answerSource": "self_verified",
    "tapItems": [
      {
        "id": "a",
        "label": "長針指 6，短針在 9 和 10 中間",
        "emoji": "⏰"
      },
      {
        "id": "b",
        "label": "長針指 12，短針指 2",
        "emoji": "⏰"
      },
      {
        "id": "c",
        "label": "長針指 6，短針正好指在 8（不在兩個數字中間）",
        "emoji": "⏰"
      },
      {
        "id": "d",
        "label": "長針指 11，短針快碰到 5",
        "emoji": "⏰"
      }
    ],
    "answer": "c"
  },
  {
    "id": "U9-CLK.HLF-S4-30",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "現在是 9 點鐘，長針走了半圈，現在是幾點？",
    "keywordsHighlight": [
      "9 點鐘",
      "半圈"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 9,
        "m": 0
      }
    ],
    "check": {
      "kind": "clock",
      "h": 9,
      "m": 0
    },
    "steps3": [
      "① 長針從 12 走半圈，會走到 6。",
      "② 長針指 6，就是半點。",
      "③ 9 點鐘過半小時，變成 9 點半。"
    ],
    "parentTip": "讓孩子自己把長針從 12 撥到 6，看看短針有沒有走到 10。",
    "answerSource": "self_verified",
    "options": [
      "9 點半",
      "10 點鐘",
      "3 點鐘"
    ],
    "answer": 0
  },
  {
    "id": "U9-CLK.ORD-S5-31",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "order_sort",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小美的一天，請依照時間先後，點選 1 → 2 → 3 → 4。",
    "keywordsHighlight": [
      "時間先後"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先分「早上、中午、下午、晚上」，再比幾點。",
      "② 早上 6 點半起床（1），早上 8 點鐘上課（2）。",
      "③ 中午 12 點半吃午餐（3），晚上 8 點半睡覺（4）。"
    ],
    "parentTip": "同樣是早上，6 點半比 8 點鐘早，請孩子比較數字大小。",
    "answerSource": "self_verified",
    "orderItems": [
      {
        "id": "d",
        "label": "🌙 晚上 8 點半刷牙睡覺"
      },
      {
        "id": "b",
        "label": "📚 早上 8 點鐘開始上課"
      },
      {
        "id": "c",
        "label": "🍱 中午 12 點半吃午餐"
      },
      {
        "id": "a",
        "label": "🌅 早上 6 點半起床"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ]
  },
  {
    "id": "U9-CLK.JPS-S5-32",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "match_pairs",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "連連看！把左邊的鐘面說明，連到右邊的時間。",
    "keywordsHighlight": [
      "連連看",
      "鐘面說明"
    ],
    "visuals": [],
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 長針剛過 12 是「剛過」，長針快到 12 是「快到」。",
      "② 長針指 12 是整點，長針指 6 且短針在兩數字中間是半點。",
      "③ l1→r3、l2→r4、l3→r2、l4→r1。"
    ],
    "parentTip": "四個說法都要看長針的位置：12 附近是剛過或快到，6 是半點。",
    "answerSource": "self_verified",
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "長針指 1，短針剛過 5"
        },
        {
          "id": "l2",
          "label": "長針指 11，短針快到 8"
        },
        {
          "id": "l3",
          "label": "長針指 12，短針指 8"
        },
        {
          "id": "l4",
          "label": "長針指 6，短針在 8 和 9 中間"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "8 點半"
        },
        {
          "id": "r2",
          "label": "8 點鐘"
        },
        {
          "id": "r3",
          "label": "5 點剛過"
        },
        {
          "id": "r4",
          "label": "快到 8 點"
        }
      ]
    },
    "answer": {
      "l1": "r3",
      "l2": "r4",
      "l3": "r2",
      "l4": "r1"
    }
  },
  {
    "id": "U9-CLK.DRW-S5-33",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "handdraw",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "現在是 12 點鐘，長針走了半圈。請在空白鐘面上畫出新的時間，畫好再看答案。",
    "keywordsHighlight": [
      "12 點鐘",
      "半圈",
      "畫出"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "blank",
        "h": 12,
        "m": 30,
        "caption": "請畫出 12 點鐘過半小時"
      }
    ],
    "check": {
      "kind": "clock",
      "h": 12,
      "m": 30
    },
    "steps3": [
      "① 12 點鐘長針走半圈，長針會指到 6。",
      "② 這是 12 點半，短針在 12 和 1 的正中間。",
      "③ 短針還沒走到 1，所以不是 1 點半。"
    ],
    "parentTip": "12 點半的短針最容易畫到 1 上，提醒孩子：還沒走到 1。",
    "answerSource": "self_verified",
    "answer": "短針畫在 12 和 1 的正中間，長針指 6"
  },
  {
    "id": "U9-CLK.MIX-S4-34",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小美 3 點鐘開始寫功課，寫了 2 小時。她幾點鐘寫完？（3 ＋ 2 ＝ ？）",
    "keywordsHighlight": [
      "3 點鐘",
      "寫了 2 小時"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "check": {
      "kind": "add",
      "a": 3,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 3 點鐘開始，過 2 小時，要用加法 3 ＋ 2。",
      "② 從 3 往後數 2 個：4、5。",
      "③ 3 ＋ 2 ＝ 5，所以是 5 點鐘寫完。"
    ],
    "parentTip": "請孩子在鐘面上，用短針從 3 跳 2 格，看看跳到哪裡。",
    "answerSource": "self_verified",
    "options": [
      "4 點鐘",
      "5 點鐘",
      "6 點鐘"
    ],
    "answer": 1
  },
  {
    "id": "U9-CLK.MIX-S5-35",
    "unitId": "U9",
    "unitRefs": [
      "U9"
    ],
    "track": "morning",
    "sourceType": "self",
    "schoolId": null,
    "alsoInSchools": [],
    "level": 5,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "現在是 5 點鐘。長針再走 2 圈，會變成幾點鐘？（5 ＋ 2 ＝ ？）",
    "keywordsHighlight": [
      "5 點鐘",
      "長針再走 2 圈"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 5,
        "m": 0
      }
    ],
    "check": {
      "kind": "add",
      "a": 5,
      "b": 2,
      "expected": 7
    },
    "steps3": [
      "① 長針走 1 圈是 1 小時，走 2 圈是 2 小時。",
      "② 5 點鐘過 2 小時，要算 5 ＋ 2，往後數 6、7。",
      "③ 5 ＋ 2 ＝ 7，所以是 7 點鐘（長針回到 12，是整點）。"
    ],
    "parentTip": "長針轉兩整圈會回到 12，所以還是整點，不是半點。",
    "answerSource": "self_verified",
    "options": [
      "6 點鐘",
      "7 點鐘",
      "7 點半"
    ],
    "answer": 1
  },
  {
    "id": "108_GUOXING-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "觀察圖片中的四個物品（糖果、圓罐、長方體餅乾盒、沙灘球），哪一個物品「容易堆疊，而且不容易滾動」？",
    "keywordsHighlight": [
      "容易堆疊",
      "不容易滾動"
    ],
    "image": "images/exams/108_guoxing_q_solids.png",
    "visuals": [],
    "options": [
      "第 3 個（長方體餅乾盒）",
      "第 2 個（圓罐）",
      "第 4 個（沙灘球）"
    ],
    "answer": 0,
    "steps3": [
      "① 第 1 個和第 4 個球形會到處滾動，不能往上疊。",
      "② 第 2 個圓罐雖然能疊，但放倒會滾動，題目要「不容易滾動」的。",
      "③ 只有第 3 個餅乾盒（長方體）都是平平的面，最好堆疊又不會滾動！"
    ],
    "parentTip": "題目有兩個條件：「容易堆疊」而且「不容易滾動」，只有長方體/正方體兩個都符合。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖片裡五個形狀，哪一個「名稱跟其他四個不一樣」？",
    "keywordsHighlight": [
      "名稱不一樣"
    ],
    "image": "images/exams/108_guoxing_q_shapes.png",
    "visuals": [],
    "options": [
      "左上方斜斜的正方形",
      "左下方的三角形",
      "右邊最小的三角形"
    ],
    "answer": 0,
    "steps3": [
      "① 仔細數邊數與角數：另外四個都只有 3 條邊、3 個角，都是三角形。",
      "② 只有左上方那個雖然斜著放，但它有 4 條一樣長的邊和 4 個方角，它是正方形！",
      "③ 所以名稱不一樣的是左上方的正方形！"
    ],
    "parentTip": "別因為三角形大小方向不同就被騙，只要 3 條邊都是三角形。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "有 17 張圖畫紙和 19 個小朋友，一個人拿 1 張，圖畫紙夠不夠？",
    "keywordsHighlight": [
      "17 張圖畫紙",
      "19 個小朋友",
      "夠不夠"
    ],
    "visuals": [],
    "options": [
      "不夠（17 比 19 小）",
      "夠（還多 2 張）",
      "剛剛好"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 17
    },
    "steps3": [
      "① 19 個小朋友每人拿 1 張，需要 19 張圖畫紙。",
      "② 老師只有 17 張圖畫紙，17 ＜ 19。",
      "③ 還差 2 張，所以圖畫紙「不夠」！"
    ],
    "parentTip": "先確認主詞是問「圖畫紙」夠不夠，17 比 19 少所以不夠。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請點選出所有「比 15 小」的數字！",
    "keywordsHighlight": [
      "比 15 小"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "10",
        "label": "10",
        "emoji": ""
      },
      {
        "id": "16",
        "label": "16",
        "emoji": ""
      },
      {
        "id": "11",
        "label": "11",
        "emoji": ""
      },
      {
        "id": "14",
        "label": "14",
        "emoji": ""
      },
      {
        "id": "18",
        "label": "18",
        "emoji": ""
      }
    ],
    "answer": [
      "10",
      "11",
      "14"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 15 前面的數才比 15 小。",
      "② 10、11、14 都比 15 小；16 和 18 都比 15 大！",
      "③ 點選 10、11、14。"
    ],
    "parentTip": "逐一比對個位與十位，找出所有比 15 小的數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "依照順序填填看：15 — （甲） — （乙） — 12 — 11 — （丙），空格依序是什麼數？",
    "keywordsHighlight": [
      "15",
      "12",
      "11"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          15,
          null,
          null,
          12,
          11,
          null
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "甲＝14、乙＝13、丙＝10",
      "甲＝13、乙＝14、丙＝10",
      "甲＝14、乙＝13、丙＝12"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 10
    },
    "steps3": [
      "① 看 12 → 11，數字由大到小（倒數）。",
      "② 15 → 14 → 13 → 12 → 11 → 10！",
      "③ 甲＝14、乙＝13、丙＝10。"
    ],
    "parentTip": "11 再倒數 1 個變成 10。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "姷婷排隊量身高，她的前面有 13 個人，姷婷排在第幾個？",
    "keywordsHighlight": [
      "前面有 13 個人",
      "排在第幾個"
    ],
    "visuals": [],
    "options": [
      "第 14 個",
      "第 13 個",
      "第 12 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 14
    },
    "steps3": [
      "① 姷婷前面有 13 個人（第 1～13 個）。",
      "② 接著輪到姷婷自己，就是第 14 個！（13 ＋ 1 ＝ 14）"
    ],
    "parentTip": "這題給「前面有幾個人」問自己排第幾個，要把自己加 1 算進去！",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看可愛小熊拼圖，數數看圖中正方形、長方形、三角形、圓形各有多少個？",
    "keywordsHighlight": [
      "正方形",
      "長方形",
      "三角形",
      "圓形"
    ],
    "image": "images/exams/108_guoxing_q_panda.png",
    "visuals": [],
    "options": [
      "正方形 4 個、長方形 1 個、三角形 3 個、圓形 8 個",
      "正方形 2 個、長方形 3 個、三角形 3 個、圓形 8 個",
      "正方形 4 個、長方形 1 個、三角形 2 個、圓形 6 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 正方形 4 個：左右兩邊小手指各 2 個（2＋2＝4）。",
      "② 長方形 1 個（身體）、三角形 3 個（鼻子 1 個＋左右腳各 1 個）。",
      "③ 圓形 8 個：大圓頭 1 ＋ 兩隻大耳 2 ＋ 兩隻耳窩 2 ＋ 兩隻眼睛 2 ＋ 肚子大圓 1 ＝ 8 個！"
    ],
    "parentTip": "拼圖內有重疊的大圓小圓（耳朵裡的小圓），教孩子由上到下、邊點邊劃記號才不會漏掉耳窩裡的小圓！",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "啟恩有 10 張獎卡，換禮物用去了 5 張，還剩下幾張獎卡？請排出算式。",
    "keywordsHighlight": [
      "10 張",
      "用去了 5 張",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 5
      }
    ],
    "answer": "10-5=5",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 5,
      "expected": 5
    },
    "steps3": [
      "① 用去 5 張代表減少了，用減法。",
      "② 10 － 5 ＝ 5，還剩下 5 張獎卡。"
    ],
    "parentTip": "10 的一半是 5，很快就能心算完成。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "有 21 瓶果汁，喝掉 1 瓶，剩下（　）瓶；再喝掉 1 瓶，剩下（　）瓶？",
    "keywordsHighlight": [
      "21 瓶",
      "喝掉 1 瓶",
      "再喝掉 1 瓶"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          21,
          null,
          null
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "剩下 20 瓶；再喝掉剩 19 瓶",
      "剩下 20 瓶；再喝掉剩 18 瓶",
      "剩下 19 瓶；再喝掉剩 18 瓶"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 19
    },
    "steps3": [
      "① 21 倒數 1 個是 20（剩 20 瓶）。",
      "② 20 跨十倒數 1 個是 19（再喝掉剩 19 瓶）！"
    ],
    "parentTip": "又是 21 → 20 → 19 跨十倒數必考題！",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看題目敘述：一盒原本有 10 顆雞蛋，畫掉（用掉）4 顆蛋，還剩下幾顆蛋？請排出減法算式。",
    "keywordsHighlight": [
      "原本有 10 顆",
      "用了 4 顆",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 4
      }
    ],
    "answer": "10-4=6",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 4,
      "expected": 6
    },
    "steps3": [
      "① 原本有 10 顆，畫掉用掉 4 顆，用減法。",
      "② 10 － 4 ＝ 6，還剩下 6 顆蛋！"
    ],
    "parentTip": "4 和 6 湊起來是 10，用減法 10－4＝6 記住。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "按照做菜吃飯發生的先後順序，由先到後點選 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "buy",
        "label": "🥬 買菜"
      },
      {
        "id": "wash",
        "label": "💧 洗菜"
      },
      {
        "id": "cook",
        "label": "🍳 炒菜"
      },
      {
        "id": "eat",
        "label": "🍚 吃飯"
      }
    ],
    "answer": [
      "buy",
      "wash",
      "cook",
      "eat"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先去市場「買菜」（1），回家「洗菜」（2）。",
      "② 放進鍋子「炒菜」（3），端上桌全家「吃飯」（4）！"
    ],
    "parentTip": "生活順序題：買菜 → 洗菜 → 炒菜 → 吃飯。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看這個時鐘，短針指在 6 和 7 的中間，長針指著 6，現在是幾點幾分？",
    "keywordsHighlight": [
      "6 和 7 的中間",
      "長針指著 6"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 6,
        "m": 30,
        "highlightRange": [
          6,
          7
        ]
      }
    ],
    "options": [
      "6 點半",
      "7 點半",
      "6 點鐘"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 6,
      "m": 30
    },
    "steps3": [
      "① 長針（藍針）指向正下方 6，表示半點。",
      "② 短針（紅針）在 6 和 7 中間，還沒走到 7。",
      "③ 兩針剛好都在 6 附近，依然要讀還沒超過的 6 ➔ 6 點半！"
    ],
    "parentTip": "6 點半時長針和短針靠得很近，容易看花，要抓準「長針看 6 讀半點、短針沒超過 7 讀 6」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "2 位小朋友原本手上共有 4 顆氣球，有 2 顆氣球飛走了，還剩下多少顆？請排出減法算式。",
    "keywordsHighlight": [
      "4 顆",
      "飛走 2 顆",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 4,
        "take": 2
      }
    ],
    "answer": "4-2=2",
    "check": {
      "kind": "sub",
      "a": 4,
      "b": 2,
      "expected": 2
    },
    "steps3": [
      "① 原來共 4 顆氣球，飛走 2 顆用減法。",
      "② 4 － 2 ＝ 2，還剩下 2 顆！"
    ],
    "parentTip": "氣球飛走是經典減法情境。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "塘塘的魚缸裡有金魚 18 條、孔雀魚 20 條，哪一種魚比較多？",
    "keywordsHighlight": [
      "18 條",
      "20 條",
      "比較多"
    ],
    "visuals": [],
    "options": [
      "孔雀魚比較多",
      "金魚比較多",
      "一樣多"
    ],
    "answer": 0,
    "steps3": [
      "① 比較 18 和 20：20 有 2 個十，18 只有 1 個十。",
      "② 20 ＞ 18，所以孔雀魚比較多！"
    ],
    "parentTip": "快速比十位大小。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "把四位小朋友一天的生活作息和對應的鐘面配對起來：",
    "keywordsHighlight": [
      "上午 6 點",
      "下午 3 點半",
      "晚上 9 點",
      "下午 6 點半"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "克立上午 6 點鐘起床"
        },
        {
          "id": "l2",
          "label": "哲閔下午 3 點半去散步"
        },
        {
          "id": "l3",
          "label": "竑葦晚上 9 點鐘上床睡覺"
        },
        {
          "id": "l4",
          "label": "沂岑下午 6 點半幫忙媽媽煮飯"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "短針指 6、長針指 12"
        },
        {
          "id": "r2",
          "label": "短針在 3 和 4 中間、長針指 6"
        },
        {
          "id": "r3",
          "label": "短針在 6 和 7 中間、長針指 6"
        },
        {
          "id": "r4",
          "label": "短針指 9、長針指 12"
        }
      ]
    },
    "answer": {
      "l1": "r1",
      "l2": "r2",
      "l3": "r4",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 6 點鐘：長針 12、短針 6；9 點鐘：長針 12、短針 9。",
      "② 3 點半：短針在 3 和 4 中間、長針 6。",
      "③ 6 點半：短針在 6 和 7 中間、長針 6。"
    ],
    "parentTip": "同時練習 6 點整（甲）與 6 點半（丙）的差別，避免混淆。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖形規律排列：△ ○ □ ▲ □ ○ △ △ △ ○ ○ □（依序從第 1 個排到第 12 個），請問第 1 個圖形和第 12 個圖形分別是什麼形狀？",
    "keywordsHighlight": [
      "第 1 個圖形",
      "第 12 個圖形"
    ],
    "visuals": [
      {
        "type": "sequence_cards",
        "items": [
          "△ (第1)",
          "○ (第2)",
          "□ (第3)",
          "…",
          "○ (第12)"
        ]
      }
    ],
    "options": [
      "第 1 個是三角形，第 12 個是圓形",
      "第 1 個是正方形，第 12 個是圓形",
      "第 1 個是三角形，第 12 個是正方形"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 12
    },
    "steps3": [
      "① 從頭開始點數這串符號，第 1 個是三角形（△）。",
      "② 順著第 1～12 個慢慢數到最後第 12 個是圓形（○）！",
      "③ 所以第 1 個是三角形，第 12 個是圓形。"
    ],
    "parentTip": "教孩子從第 1 個開始一邊點一邊寫出 1～12 編號。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "小朋友排成一隊玩直排輪！看圖片從左上方第 1 個數過來：全部有幾個人？箭頭指的「昕璇」排在第幾個，她的前 1 個和後 1 個各排在第幾個？",
    "keywordsHighlight": [
      "全部有",
      "昕璇",
      "前 1 個",
      "後 1 個"
    ],
    "image": "images/exams/108_guoxing_q_skaters.png",
    "visuals": [],
    "options": [
      "全部 25 人；昕璇第 16 個，前 1 個第 15 個，後 1 個第 17 個",
      "全部 24 人；昕璇第 16 個，前 1 個第 15 個，後 1 個第 17 個",
      "全部 25 人；昕璇第 15 個，前 1 個第 14 個，後 1 個第 16 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 25
    },
    "steps3": [
      "① 沿著彎曲的直排輪隊伍點名並做記號：上排 1～12（第 12 個在右上轉彎），接著往下轉到下排：13、14、15、16（昕璇）、17…一直數到最左下角共 25 人！",
      "② 昕璇排在第 16 個。",
      "③ 她的前 1 個是 16 － 1 ＝ 第 15 個；後 1 個是 16 ＋ 1 ＝ 第 17 個！"
    ],
    "parentTip": "遇到 S 型長隊伍，強烈建議每數 5 個或每 10 個做個小記號，就不會數錯！",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖片誰比較早起床？（哥哥已經醒來在刷牙，弟弟還在棉被裡睡覺）",
    "keywordsHighlight": [
      "誰比較早起床"
    ],
    "image": "images/exams/108_guoxing_q_wakeup.png",
    "visuals": [],
    "options": [
      "哥哥比較早起床",
      "弟弟比較早起床",
      "兩個人一樣早"
    ],
    "answer": 0,
    "steps3": [
      "① 看兩個時鐘：哥哥那顆時鐘比較早（已經爬起來刷牙），弟弟還在睡懶覺！",
      "② 比較誰較早起床，答案是哥哥！"
    ],
    "parentTip": "請孩子觀察圖片裡誰眼睛張開在刷牙、誰閉著眼睛還在棉被裡。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "水池裡有 8 片葉子，撈走 6 片後，水池裡還有幾片葉子？請排出算式。",
    "keywordsHighlight": [
      "8 片",
      "撈走 6 片",
      "還有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 6
      }
    ],
    "answer": "8-6=2",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 6,
      "expected": 2
    },
    "steps3": [
      "① 撈走表示水池裡的葉子變少了，用減法。",
      "② 8 － 6 ＝ 2，水池裡還有 2 片葉子！"
    ],
    "parentTip": "「撈走」、「拿走」、「吃掉」都用減法。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "桌上有 5 把剪刀和 9 把尺，剪刀比尺少幾把？請排出減法算式。",
    "keywordsHighlight": [
      "5 把剪刀",
      "9 把尺",
      "少幾把"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 9,
        "bottomCount": 5,
        "topLabel": "尺",
        "bottomLabel": "剪刀"
      }
    ],
    "answer": "9-5=4",
    "check": {
      "kind": "cmp_diff",
      "a": 9,
      "b": 5,
      "expected": 4
    },
    "steps3": [
      "① 比誰少幾把，用較多的尺減去較少的剪刀。",
      "② 9 － 5 ＝ 4，剪刀少 4 把！"
    ],
    "parentTip": "再次強化比較題「大數減小數」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "爸爸帶芯琳到夜市玩套圈圈遊戲，爸爸套中 3 個，芯琳沒有套中，爸爸和芯琳一共套中幾個？請排出算式。",
    "keywordsHighlight": [
      "套中 3 個",
      "沒有套中",
      "一共套中"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 0,
        "leftLabel": "爸爸",
        "rightLabel": "芯琳"
      }
    ],
    "answer": "3+0=3",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 0,
      "expected": 3
    },
    "steps3": [
      "① 「沒有套中」就是 0 個！",
      "② 3 ＋ 0 ＝ 3，一共套中 3 個。"
    ],
    "parentTip": "將文字「沒有」換成數字 0。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "煒宸有 10 輛小汽車，不小心弄壞 3 輛，煒宸現在有幾輛小汽車？請排出算式。",
    "keywordsHighlight": [
      "10 輛",
      "弄壞 3 輛",
      "現在有"
    ],
    "visuals": [],
    "answer": "10-3=7",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 3,
      "expected": 7
    },
    "steps3": [
      "① 弄壞 3 輛不能玩了，從 10 裡面減掉 3。",
      "② 10 － 3 ＝ 7，現在有 7 輛小汽車。"
    ],
    "parentTip": "應用題中「弄壞」等同於扣除，要用減法。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_GUOXING-Q23",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_guoxing",
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "老師有 10 張貼紙，送給心辰 5 張，送給心言 4 張，老師「全部送出」幾張貼紙？請排出算式。（小心多餘數字陷阱！）",
    "keywordsHighlight": [
      "送給心辰 5 張",
      "送給心言 4 張",
      "全部送出"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 4,
        "leftLabel": "給心辰",
        "rightLabel": "給心言"
      }
    ],
    "answer": "5+4=9",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 4,
      "expected": 9
    },
    "steps3": [
      "① 注意最後一問：題目問「全部送出幾張」，不是問「老師還剩幾張」喔！",
      "② 「老師有 10 張貼紙」只是多餘資訊，只要把送出去的兩份加起來就好！",
      "③ 5 ＋ 4 ＝ 9，全部送出 9 張貼紙！"
    ],
    "parentTip": "壓軸大魔王題！很多小孩沒看清問句，看到 10 和送給別人就去算 10－5－4＝1，一定要先畫底線圈出問句：「全部送出幾張」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "妙妙的生日到了！看這個時鐘，長針指著 12，短針指著 10，這是生日會開始的時間，請問是幾點？",
    "keywordsHighlight": [
      "長針指著 12",
      "短針指著 10"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 10,
        "m": 0
      }
    ],
    "options": [
      "① 上午 10 點",
      "② 上午 9 點",
      "③ 中午 12 點"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 10,
      "m": 0
    },
    "steps3": [
      "① 長針（藍針）指著 12，代表整點。",
      "② 短針（紅針）指著 10。",
      "③ 所以生日會開始的時間是 ① 上午 10 點！"
    ],
    "parentTip": "先看長針在 12 確定是整點，再讀短針指向的數字 10。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "媽媽先烤 4 個蛋糕，再烤 2 個蛋糕，媽媽總共烤了幾個蛋糕？",
    "keywordsHighlight": [
      "先烤 4 個",
      "再烤 2 個",
      "總共"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 2,
        "leftLabel": "先烤",
        "rightLabel": "再烤"
      }
    ],
    "options": [
      "① 4 個",
      "② 5 個",
      "③ 6 個"
    ],
    "answer": 2,
    "check": {
      "kind": "add",
      "a": 4,
      "b": 2,
      "expected": 6
    },
    "steps3": [
      "① 先烤 4 個，再烤 2 個，問總共有幾個用加法。",
      "② 4 ＋ 2 ＝ 6。",
      "③ 總共烤了 ③ 6 個蛋糕。"
    ],
    "parentTip": "從 4 接著數 2 個：5、6。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "妙妙準備了 7 瓶牛奶和 9 瓶果汁，請問牛奶比果汁少幾瓶？",
    "keywordsHighlight": [
      "7 瓶牛奶",
      "9 瓶果汁",
      "少幾瓶"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 9,
        "bottomCount": 7,
        "topLabel": "果汁",
        "bottomLabel": "牛奶"
      }
    ],
    "options": [
      "① 4 瓶",
      "② 2 瓶",
      "③ 8 瓶"
    ],
    "answer": 1,
    "check": {
      "kind": "cmp_diff",
      "a": 9,
      "b": 7,
      "expected": 2
    },
    "steps3": [
      "① 比誰少幾瓶，要用大數減小數。",
      "② 9 － 7 ＝ 2。",
      "③ 牛奶比果汁少 ② 2 瓶！"
    ],
    "parentTip": "提醒孩子算式不要看成 7－9，要把較大的 9 放前面。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "原有 8 個人來參加生日會，後來走了 2 個人，現在還有幾個人？可以用哪一個算式表示答案？",
    "keywordsHighlight": [
      "原有 8 個",
      "走了 2 個",
      "還有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 2
      }
    ],
    "options": [
      "① 8＋2＝10",
      "② 8－2＝6",
      "③ 2＋6＝8"
    ],
    "answer": 1,
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 2,
      "expected": 6
    },
    "steps3": [
      "① 「走了 2 個人」表示人變少了，要用減法。",
      "② 原有 8 人減掉離開的 2 人：8 － 2 ＝ 6。",
      "③ 選 ② 8－2＝6！"
    ],
    "parentTip": "「走了」、「飛走了」、「吃掉了」都是減少，要用減號。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "生日會結束之後，妙妙洗了 5 個杯子，還有 3 個杯子沒洗，請問她總共要洗幾個杯子？",
    "keywordsHighlight": [
      "洗了 5 個",
      "還有 3 個沒洗",
      "總共要洗"
    ],
    "visuals": [],
    "options": [
      "① 5 個",
      "② 3 個",
      "③ 8 個"
    ],
    "answer": 2,
    "check": {
      "kind": "add",
      "a": 5,
      "b": 3,
      "expected": 8
    },
    "steps3": [
      "① 已經洗好的 5 個，加上還沒洗的 3 個，就是全部要洗的數量。",
      "② 5 ＋ 3 ＝ 8。",
      "③ 總共要洗 ③ 8 個杯子！"
    ],
    "parentTip": "部分（已洗）＋ 另一部分（未洗）＝ 全部，容易被「還有」誤導寫減法。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看題目敘述：原來有 4 隻小雞，又跑來 4 隻小雞，一共有多少隻小雞？請排出算式。",
    "keywordsHighlight": [
      "原來有 4 隻",
      "又跑來 4 隻",
      "一共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 4,
        "leftLabel": "原來",
        "rightLabel": "又跑來"
      }
    ],
    "answer": "4+4=8",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 4,
      "expected": 8
    },
    "steps3": [
      "① 「又跑來」表示小雞變多了，用加法。",
      "② 4 ＋ 4 ＝ 8。",
      "③ 一共有 8 隻小雞。"
    ],
    "parentTip": "對稱數相加 4＋4＝8 是很好的快速記憶點。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "魚缸裡面有幾條圓嘟嘟小魚、幾條尖頭小魚，還有 4 隻蝦子？請問魚缸裡「一共有幾條魚」？（注意不要算進蝦子喔！）",
    "keywordsHighlight": [
      "4 隻蝦子",
      "一共有幾條魚"
    ],
    "image": "images/exams/108_hesheng_q_fish.png",
    "visuals": [],
    "options": [
      "2 條＋3 條＝5 條魚",
      "2 條＋3 條＋4 隻＝9 條魚",
      "3 條＋4 條＝7 條魚"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 2,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 數數看魚缸裡：圓臉小魚有 2 條、條紋尖臉小魚有 3 條。",
      "② 題目只問「一共有幾條魚」，底下的 4 隻蝦子不能算進去！",
      "③ 2 ＋ 3 ＝ 5，魚缸裡一共有 5 條魚！"
    ],
    "parentTip": "超經典「多餘資訊」考題！魚和蝦子不同類，問魚的數量時一定要把蝦子踢掉。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "看圖填填看：花園裡原來有 10 隻蝴蝶，右邊飛走了幾隻？現在花園裡還剩下幾隻蝴蝶？",
    "keywordsHighlight": [
      "原來有 10 隻",
      "飛走了",
      "剩下"
    ],
    "image": "images/exams/108_hesheng_q_butterflies.png",
    "visuals": [],
    "options": [
      "飛走 5 隻，剩下 5 隻",
      "飛走 4 隻，剩下 6 隻",
      "飛走 6 隻，剩下 4 隻"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 5,
      "expected": 5
    },
    "steps3": [
      "① 點數右邊寫著「飛走了」的那群蝴蝶：1、2、3、4、5，共 5 隻。",
      "② 數數留在花朵旁邊的蝴蝶：也有 5 隻。",
      "③ 10 － 5 ＝ 5，飛走 5 隻、剩下 5 隻！"
    ],
    "parentTip": "先分清楚圖中哪一邊是飛走的，再核對左右數量合起來是否為 10。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "看圖寫出減法算式：桌上原本有 7 顆櫻桃，圈起來拿走了幾顆？還剩幾顆？請排出完整算式。",
    "keywordsHighlight": [
      "7",
      "拿走"
    ],
    "image": "images/exams/108_hesheng_q_cherries.png",
    "visuals": [],
    "answer": "7-2=5",
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 圖中共有 7 顆櫻桃，圓圈框住並用箭頭拿走 2 顆。",
      "② 還剩旁邊的 5 顆沒被拿走。",
      "③ 減法算式記成：7 － 2 ＝ 5。"
    ],
    "parentTip": "看箭頭指向外面代表「拿走」，圈起來幾顆就減去幾。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "妙妙生日時吃了生日蛋糕。看圖並按事情發生的先後排出正確順序（1 → 2 → 3）：",
    "keywordsHighlight": [
      "先後",
      "順序"
    ],
    "image": "images/exams/108_hesheng_q_cake_seq.png",
    "visuals": [],
    "orderItems": [
      {
        "id": "a",
        "label": "ㄅ 買蛋糕"
      },
      {
        "id": "b",
        "label": "ㄇ 吹蠟燭"
      },
      {
        "id": "c",
        "label": "ㄆ 吃蛋糕"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "check": {
      "kind": "seq",
      "expected": 3
    },
    "steps3": [
      "① 慶生第一步一定是先去蛋糕店「ㄅ 買蛋糕」（1）。",
      "② 買回家點蠟燭許願、接著「ㄇ 吹蠟燭」（2）。",
      "③ 最後切開來「ㄆ 吃蛋糕」（3）！"
    ],
    "parentTip": "請孩子假想自己過生日的步驟，先買、再吹蠟燭、最後才能吃。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "3 點半時，時鐘的短針和長針分別指在哪裡？",
    "keywordsHighlight": [
      "3 點半",
      "短針",
      "長針"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 3,
        "m": 30,
        "highlightRange": [
          3,
          4
        ]
      }
    ],
    "options": [
      "短針在 3 和 4 中間，長針指著 6",
      "短針指著 3，長針指著 12",
      "短針在 3 和 4 中間，長針指著 12"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 30
    },
    "steps3": [
      "① 「點半」代表長針走半圈，一定指著數字 6。",
      "② 3 點多還沒到 4 點，短針會指在 3 和 4 的中間。",
      "③ 所以選「短針在 3 和 4 中間，長針指著 6」！"
    ],
    "parentTip": "半點時短針一定「卡在兩個數字中間」，不會正正指在 3 上喔。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "圖片上方有 3 顆愛心、4 顆星星，愛心和星星相差幾個？請排出減法算式。",
    "keywordsHighlight": [
      "3 顆愛心",
      "4 顆星星",
      "相差幾個"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 4,
        "bottomCount": 3,
        "topLabel": "星星",
        "bottomLabel": "愛心"
      }
    ],
    "answer": "4-3=1",
    "check": {
      "kind": "cmp_diff",
      "a": 4,
      "b": 3,
      "expected": 1
    },
    "steps3": [
      "① 問「相差幾個」，也是用一對一比較，算式寫成大數減小數。",
      "② 星星 4 顆比愛心 3 顆多：4 － 3 ＝ 1。",
      "③ 相差 1 個！"
    ],
    "parentTip": "讓孩子理解「相差幾個」＝「誰比誰多幾個／少幾個」，全部用大數減小數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "12 點鐘時，長針和短針各指著數字幾？",
    "keywordsHighlight": [
      "12 點鐘",
      "長針",
      "短針"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 12,
        "m": 0
      }
    ],
    "options": [
      "長針指著 12，短針指著 12",
      "長針指著 6，短針指著 12",
      "長針指著 12，短針指著 6"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 12,
      "m": 0
    },
    "steps3": [
      "① 整點時，長針固定指著 12。",
      "② 12 點鐘時，短針也指著 12，兩根針重疊在一起向上指！",
      "③ 所以長針指著 12、短針也指著 12。"
    ],
    "parentTip": "12 點鐘和 6 點半容易混，12 點鐘兩針都重疊指在 12。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "半點時鐘配對！把敘述的時鐘和正確的時間連起來。",
    "keywordsHighlight": [
      "半點",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "短針在 1 和 2 中間、長針指 6"
        },
        {
          "id": "l2",
          "label": "短針在 8 和 9 中間、長針指 6"
        },
        {
          "id": "l3",
          "label": "短針在 3 和 4 中間、長針指 6"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "8 點半"
        },
        {
          "id": "r2",
          "label": "1 點半"
        },
        {
          "id": "r3",
          "label": "3 點半"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r1",
      "l3": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 長針都指著 6，都是「幾點半」。",
      "② 短針在 1 和 2 中間 ➔ 1 點半；在 8 和 9 中間 ➔ 8 點半。",
      "③ 在 3 和 4 中間 ➔ 3 點半！"
    ],
    "parentTip": "複習「看兩個數字之間較小的那個」就不怕看錯半點。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把左邊算式和算出來的正確數字答案連起來！",
    "keywordsHighlight": [
      "連出正確的答案"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "7 ＋ 1"
        },
        {
          "id": "l2",
          "label": "3 ＋ 6"
        },
        {
          "id": "l3",
          "label": "6 ＋ 0"
        },
        {
          "id": "l4",
          "label": "4 ＋ 3"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "9"
        },
        {
          "id": "r2",
          "label": "8"
        },
        {
          "id": "r3",
          "label": "7"
        },
        {
          "id": "r4",
          "label": "6"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r1",
      "l3": "r4",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先算每一題：7＋1＝8、3＋6＝9、6＋0＝6、4＋3＝7。",
      "② 把「8、9、6、7」各自連到對應的數字卡。",
      "③ 特別注意 6＋0 還是 6，不會變大也不會變 0！"
    ],
    "parentTip": "遇到 0 的加減容易恍神，提醒任何數加 0 還是原來的數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "原本的時鐘是「9 點鐘」，長針走「半圈」之後，下面哪一個鐘面才是正確的時間？",
    "keywordsHighlight": [
      "9 點鐘",
      "長針走半圈"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 9,
        "m": 0
      },
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 9,
        "m": 30,
        "highlightRange": [
          9,
          10
        ]
      }
    ],
    "options": [
      "② 9 點半（短針在 9 和 10 中間，長針指 6）",
      "① 10 點半（短針在 10 和 11 中間，長針指 6）",
      "9 點鐘不變"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 9,
      "m": 30
    },
    "steps3": [
      "① 一圈是 1 小時，長針從 12 走「半圈」會剛好走到正下方的 6（經過半小時）。",
      "② 原來是 9 點鐘，過了半小時會變成「9 點半」。",
      "③ 短針往 10 走了一半，停在 9 和 10 中間，所以是 ② 9 點半！"
    ],
    "parentTip": "這題考「長針走半圈＝過了半小時」，用家裡的真實時鐘轉半圈給孩子看最有感。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "做哪一件事花的時間比較長？① 洗手 ② 洗澡",
    "keywordsHighlight": [
      "花的時間",
      "比較長"
    ],
    "image": "images/exams/108_hesheng_q_wash.png",
    "visuals": [],
    "options": [
      "② 洗澡花的時間比較長",
      "① 洗手花的時間比較長",
      "兩件事花的時間一樣長"
    ],
    "answer": 0,
    "steps3": [
      "① 洗手只要沖洗雙手擦乾，很快就好了。",
      "② 洗澡要洗頭、洗身體還要擦乾穿衣服，需要比較多時間。",
      "③ 所以 ② 洗澡花的時間比較長！"
    ],
    "parentTip": "結合日常經驗比較時間長短，讓孩子說說為什麼洗澡比洗手久。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "老師在黑板寫著 1+1=2，妙妙在上數學課！鐘面是 10 點半，請問妙妙是在哪一個時間上數學課？",
    "keywordsHighlight": [
      "上數學課",
      "10 點半"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 10,
        "m": 30,
        "highlightRange": [
          10,
          11
        ]
      }
    ],
    "options": [
      "上午 10 點半",
      "下午 10 點半",
      "晚上 10 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 10,
      "m": 30
    },
    "steps3": [
      "① 小朋友在學校上課是在白天。",
      "② 白天 10 點半叫做「上午 10 點半」。",
      "③ 下午/晚上 10 點半是睡覺時間，不會在學校上數學課！"
    ],
    "parentTip": "時鐘一圈只有 12 個數字，必須加上「上午、中午、下午、晚上」來分辨生活作息。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看鐘面（短針在 7 和 8 中間，長針指著 6），三位小朋友誰說錯了？\n小天：「鐘面的長針指向 6。」\n小海：「鐘面的短針指向 6。」\n小秋：「鐘面的時間是 7 點半。」",
    "keywordsHighlight": [
      "短針",
      "長針",
      "誰說錯了"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 7,
        "m": 30,
        "highlightRange": [
          7,
          8
        ]
      }
    ],
    "options": [
      "小海說錯了",
      "小天說錯了",
      "小秋說錯了"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 7,
      "m": 30
    },
    "steps3": [
      "① 長針（細長）指向 6，所以小天說得對！",
      "② 短針（粗短）在 7 和 8 中間，所以現在是 7 點半，小秋說得也對！",
      "③ 指向 6 的是長針不是短針，所以小海說錯了！"
    ],
    "parentTip": "長針和短針的名稱一定要分清楚，避免看錯哪一根針在 6。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "停車場裡有 3 輛汽車和 6 輛遊覽車，合起來有幾輛車？請排出算式。",
    "keywordsHighlight": [
      "3 輛",
      "6 輛",
      "合起來"
    ],
    "visuals": [],
    "answer": "3+6=9",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 6,
      "expected": 9
    },
    "steps3": [
      "① 問「合起來有幾輛」，要用加法。",
      "② 3 ＋ 6 ＝ 9。",
      "③ 合起來有 9 輛車。"
    ],
    "parentTip": "可以從 6 接著數 3 個：7、8、9。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "弟弟玩射水球，第一次射中 7 顆，第二次沒射中，弟弟共射中幾顆水球？請排出算式。",
    "keywordsHighlight": [
      "射中 7 顆",
      "第二次沒射中",
      "共射中"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 7,
        "right": 0,
        "leftLabel": "第一次",
        "rightLabel": "第二次"
      }
    ],
    "answer": "7+0=7",
    "check": {
      "kind": "add",
      "a": 7,
      "b": 0,
      "expected": 7
    },
    "steps3": [
      "① 「沒射中」就是 0 顆！",
      "② 兩次合起來用加法：7 ＋ 0 ＝ 7。",
      "③ 弟弟共射中 7 顆水球。"
    ],
    "parentTip": "題目裡的「沒有」、「沒射中」在數學裡都是數字 0。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HESHENG-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_hesheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "媽媽買了 9 顆蛋，做蛋糕用了 2 顆，還剩下幾顆蛋？請排出算式。",
    "keywordsHighlight": [
      "買了 9 顆",
      "用了 2 顆",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 9,
        "take": 2
      }
    ],
    "answer": "9-2=7",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 2,
      "expected": 7
    },
    "steps3": [
      "① 原來 9 顆，用掉 2 顆變少了，用減法。",
      "② 9 － 2 ＝ 7。",
      "③ 還剩下 7 顆蛋。"
    ],
    "parentTip": "提示：原手寫解答影本答欄誤筆寫成 5 顆，正確算式為 9 － 2 ＝ 7 顆！",
    "pdfErrataNote": "原 108 鶴聲國小手寫解答頁五、4 答欄誤寫為 9-2=5，依題幹「9顆蛋用了2顆」核正為 9-2=7。",
    "answerSource": "self_verified"
  },
  {
    "id": "108_HOUDE-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖數一數，多的畫掉、不夠的畫 ○ 補上去：(1) 要湊成 17 個蛋糕，圖裡本來有幾個？ (2) 要湊成 16 朵花，圖裡還缺幾朵？",
    "keywordsHighlight": [
      "17 個蛋糕",
      "16 朵花",
      "補上去"
    ],
    "image": "images/exams/108_houde_q_count.png",
    "visuals": [],
    "options": [
      "本來有 20 個蛋糕（要畫掉 3 個）；本來有 13 朵花（要補畫 3 朵）",
      "本來有 19 個蛋糕（要畫掉 2 個）；本來有 13 朵花（要補畫 3 朵）",
      "本來有 20 個蛋糕（要畫掉 3 個）；本來有 14 朵花（要補畫 2 朵）"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 17
    },
    "steps3": [
      "① 數左邊的蛋糕：一排 5 個共 4 排，本來有 20 個！要變成 17 個要畫掉 3 個。",
      "② 數右邊的花：上面 5 朵、中間 4 朵、下面 4 朵，共 13 朵！",
      "③ 從 13 數到 16：14、15、16，還要再畫 3 朵補上去！"
    ],
    "parentTip": "多畫少補題型能訓練孩子對「目標數量」與「目前數量」的差額掌握。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "媽媽買了 5 個蘋果和 8 個芭樂，蘋果比芭樂少幾個？請排出減法算式。",
    "keywordsHighlight": [
      "5 個蘋果",
      "8 個芭樂",
      "少幾個"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 8,
        "bottomCount": 5,
        "topLabel": "芭樂",
        "bottomLabel": "蘋果"
      }
    ],
    "answer": "8-5=3",
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 5,
      "expected": 3
    },
    "steps3": [
      "① 一對一對齊比較，芭樂 8 個比蘋果 5 個多。",
      "② 大數減小數：8 － 5 ＝ 3。",
      "③ 蘋果比芭樂少 3 個！"
    ],
    "parentTip": "提醒孩子寫出大數減小數 8－5＝3，不要反寫 5－8。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "寵物店有 18 隻小貓和 22 隻小狗，哪一種比較少？",
    "keywordsHighlight": [
      "18 隻",
      "22 隻",
      "比較少"
    ],
    "visuals": [],
    "options": [
      "小貓比較少",
      "小狗比較少",
      "一樣多"
    ],
    "answer": 0,
    "steps3": [
      "① 比較 18 和 22：18 只有 1 個十，22 有 2 個十。",
      "② 18 比 22 小。",
      "③ 注意題目問「哪一種比較少」，要選小貓！"
    ],
    "parentTip": "確認孩子有讀到「比較少」，不要反射就選比較大的 22。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "媽媽買了 21 顆包子，有 23 個袋子，1 個袋子裝 1 顆包子，袋子夠不夠？",
    "keywordsHighlight": [
      "21 顆包子",
      "23 個袋子",
      "袋子夠不夠"
    ],
    "visuals": [],
    "options": [
      "夠（23 比 21 大）",
      "不夠（21 比 23 少）",
      "剛好用完"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 23
    },
    "steps3": [
      "① 有 21 顆包子，需要 21 個袋子來裝。",
      "② 現在有 23 個袋子，23 ＞ 21，裝完還多 2 個袋子！",
      "③ 所以袋子一定夠！"
    ],
    "parentTip": "先看清楚是比較「袋子夠不夠裝包子」，23＞21 所以夠。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比比看，兩組數字「(1) 16、30、26」和「(2) 14、13、23」中，最大的數和最小的數各是多少？",
    "keywordsHighlight": [
      "最大的數",
      "最小的數"
    ],
    "visuals": [],
    "options": [
      "(1) 最大 30、最小 16；(2) 最大 23、最小 13",
      "(1) 最大 26、最小 16；(2) 最大 23、最小 14",
      "(1) 最大 30、最小 26；(2) 最大 14、最小 13"
    ],
    "answer": 0,
    "steps3": [
      "① 「16、30、26」：3 個十的 30 最大，1 個十的 16 最小。",
      "② 「14、13、23」：2 個十的 23 最大，13 比 14 小所以 13 最小。"
    ],
    "parentTip": "看十位數能最快分出誰最大誰最小。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "蝴蝶找花朵！把算式和正確答案連起來。",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "6 ＋ 1"
        },
        {
          "id": "l2",
          "label": "3 ＋ 5"
        },
        {
          "id": "l3",
          "label": "2 ＋ 7"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "9"
        },
        {
          "id": "r2",
          "label": "8"
        },
        {
          "id": "r3",
          "label": "7"
        }
      ]
    },
    "answer": {
      "l1": "r3",
      "l2": "r2",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 6＋1＝7、3＋5＝8、2＋7＝9。",
      "② 各自連到對應的 7、8、9 花朵！"
    ],
    "parentTip": "基礎加減心算配對。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "把答案相同的算式連起來！",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "4 ＋ 5"
        },
        {
          "id": "l2",
          "label": "2 ＋ 5"
        },
        {
          "id": "l3",
          "label": "1 ＋ 3"
        },
        {
          "id": "l4",
          "label": "0 ＋ 6"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "7 － 0"
        },
        {
          "id": "r2",
          "label": "6 － 2"
        },
        {
          "id": "r3",
          "label": "9 － 3"
        },
        {
          "id": "r4",
          "label": "10 － 1"
        }
      ]
    },
    "answer": {
      "l1": "r4",
      "l2": "r1",
      "l3": "r2",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 上排：4＋5＝9、2＋5＝7、1＋3＝4、0＋6＝6。",
      "② 下排：7－0＝7、6－2＝4、9－3＝6、10－1＝9。",
      "③ 把 9、7、4、6 的算式配對！"
    ],
    "parentTip": "含有 0 的加減 0＋6＝6 與 7－0＝7 是常考關鍵。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "算算看「7＋0」、「7－7」、「9－0」這三題的答案依序是多少？",
    "keywordsHighlight": [
      "7＋0",
      "7－7",
      "9－0"
    ],
    "visuals": [],
    "options": [
      "7、0、9",
      "0、0、9",
      "7、7、0"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 7,
      "expected": 0
    },
    "steps3": [
      "① 7＋0＝7（加 0 不變）。",
      "② 7－7＝0（全部減光光變 0）。",
      "③ 9－0＝9（減 0 不變），所以依序是 7、0、9！"
    ],
    "parentTip": "同時辨別加 0、減 0、自己減自己的差異。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看這個時鐘，長針指著 12，短針指著 3，現在是幾點鐘？",
    "keywordsHighlight": [
      "長針指著 12",
      "短針指著 3"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "options": [
      "3 點鐘",
      "12 點鐘",
      "3 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 0
    },
    "steps3": [
      "① 長針指著 12 代表整點。",
      "② 短針指著 3，所以現在是 3 點鐘！"
    ],
    "parentTip": "基礎整點判讀。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看看這個時鐘：短針指在 5 和 6 的中間，長針指著 6，現在是幾點幾分？",
    "keywordsHighlight": [
      "5 和 6 的中間",
      "長針指著 6"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 5,
        "m": 30,
        "highlightRange": [
          5,
          6
        ]
      }
    ],
    "options": [
      "5 點半",
      "6 點半",
      "5 點鐘"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 5,
      "m": 30
    },
    "steps3": [
      "① 長針指著 6 代表半點。",
      "② 短針還沒走到 6，停在 5 和 6 中間，所以是 5 點半！"
    ],
    "parentTip": "請孩子指著 5 和 6 中間，確認沒有超過 6。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小熊們排隊買花，阿德（戴眼鏡小熊）排在第 21 個。他前面排了幾隻小熊？看圖點數，全部總共有幾隻小熊在排隊？",
    "keywordsHighlight": [
      "排在第 21 個",
      "前面排了",
      "總共有幾隻"
    ],
    "image": "images/exams/108_houde_q_bears.png",
    "visuals": [],
    "options": [
      "前面有 20 隻，總共有 28 隻小熊",
      "前面有 21 隻，總共有 28 隻小熊",
      "前面有 20 隻，總共有 27 隻小熊"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 28
    },
    "steps3": [
      "① 阿德排在第 21 個，所以他前面有第 1～20 隻，一共 20 隻小熊。",
      "② 接著從阿德 21 往後點數剩下的小熊：22、23、24、25、26、27、28！",
      "③ 所以總共有 28 隻小熊在排隊，而且阿德比後面戴蝴蝶結的小熊先買到花！"
    ],
    "parentTip": "這題同時考「前面有幾隻（N－1）」與「從圖中接續點數到最後」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把「16、13、19、25、21」這五個數字「從大排到小」點選出來（最大當第 1 個）：",
    "keywordsHighlight": [
      "從大排到小"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "a",
        "label": "25"
      },
      {
        "id": "b",
        "label": "21"
      },
      {
        "id": "c",
        "label": "19"
      },
      {
        "id": "d",
        "label": "16"
      },
      {
        "id": "e",
        "label": "13"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d",
      "e"
    ],
    "check": {
      "kind": "seq",
      "expected": 5
    },
    "steps3": [
      "① 先看 2 個十的數字：25 ＞ 21。",
      "② 再看 1 個十的數字：19 ＞ 16 ＞ 13。",
      "③ 由大到小排完：25 → 21 → 19 → 16 → 13！"
    ],
    "parentTip": "確認「從大到小」方向不要排反。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "這是一天中「下午」的 4 個時刻，請按照先後順序，由早到晚排好 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "下午",
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "t2",
        "label": "🕒 下午 2 點鐘（短針指 2、長針指 12）"
      },
      {
        "id": "t2h",
        "label": "🕞 下午 2 點半（短針在 2 和 3 中間、長針指 6）"
      },
      {
        "id": "t3",
        "label": "🕒 下午 3 點鐘（短針指 3、長針指 12）"
      },
      {
        "id": "t4h",
        "label": "🕟 下午 4 點半（短針在 4 和 5 中間、長針指 6）"
      }
    ],
    "answer": [
      "t2",
      "t2h",
      "t3",
      "t4h"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先是整點「下午 2 點鐘」（1）。",
      "② 長針走半圈到「下午 2 點半」（2），再走到「下午 3 點鐘」（3）。",
      "③ 最後才是「下午 4 點半」（4）！"
    ],
    "parentTip": "同一天下午，點半在整點後面、下一個整點前面。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "桌上有數字卡「11、8、9、15、14」，在「比 8 大，比 14 小」的數中，有哪三個數字卡不見了？點選出來！",
    "keywordsHighlight": [
      "比 8 大",
      "比 14 小",
      "不見了"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "9",
        "label": "9",
        "emoji": ""
      },
      {
        "id": "10",
        "label": "10",
        "emoji": ""
      },
      {
        "id": "11",
        "label": "11",
        "emoji": ""
      },
      {
        "id": "12",
        "label": "12",
        "emoji": ""
      },
      {
        "id": "13",
        "label": "13",
        "emoji": ""
      },
      {
        "id": "14",
        "label": "14",
        "emoji": ""
      }
    ],
    "answer": [
      "10",
      "12",
      "13"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先列出所有比 8 大、比 14 小的數：9、10、11、12、13！（14 本身不算比 14 小）",
      "② 看看手上已經有的卡片：9 和 11 都在。",
      "③ 畫掉已經有的 9 和 11，不見的就是 10、12、13！"
    ],
    "parentTip": "教孩子先把「9、10、11、12、13」寫成一排，再把題目裡有的劃掉，就不怕遺漏或選到 14。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按順序填填看：(1) 順數「（　）—（　）— 16 —（　）— 18 — 19」；(2) 倒數「（　）— 29 —（　）—（　）— 26 —（　）」，第 (2) 題的 4 個空格依序是什麼？",
    "keywordsHighlight": [
      "29",
      "26",
      "倒數"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          null,
          29,
          null,
          null,
          26,
          null
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "30、28、27、25",
      "28、27、25、24",
      "30、27、28、25"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 30
    },
    "steps3": [
      "① 看「29 → 26」，數字越變越小（倒數）。",
      "② 29 左邊比它多 1 是 30；29 往後倒數：28、27、26、25。",
      "③ 另外第 (1) 題是：14、15、16、17、18、19！"
    ],
    "parentTip": "最左邊一格要在 29 的前面再推回去變 30，很容易錯寫 28 喔。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "姐姐先吃了 5 塊巧克力，又吃了 3 塊，一共吃了幾塊巧克力？請排出算式。",
    "keywordsHighlight": [
      "先吃了 5 塊",
      "又吃了 3 塊",
      "一共吃了"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 3,
        "leftLabel": "先吃",
        "rightLabel": "又吃"
      }
    ],
    "answer": "5+3=8",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 3,
      "expected": 8
    },
    "steps3": [
      "① 問「一共吃了幾塊」，要把兩次吃的合起來用加法。",
      "② 5 ＋ 3 ＝ 8，一共吃了 8 塊巧克力！"
    ],
    "parentTip": "「吃掉」有時也是問「一共吃掉多少」，要看清楚問句不能看到吃掉就減！",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "魚缸裡有 6 條魚，又倒進 3 條魚，魚缸裡一共有幾條魚？請排出算式。",
    "keywordsHighlight": [
      "6 條魚",
      "又倒進 3 條",
      "一共有"
    ],
    "visuals": [],
    "answer": "6+3=9",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 3,
      "expected": 9
    },
    "steps3": [
      "① 又倒進 3 條，數量變多了用加法。",
      "② 6 ＋ 3 ＝ 9，一共有 9 條魚。"
    ],
    "parentTip": "從 6 往上數 3 個：7、8、9。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "火車一共有 9 節車廂，有 4 節車廂載滿了貨物，還剩下幾節車廂是空的？請排出算式。",
    "keywordsHighlight": [
      "一共有 9 節",
      "4 節載滿",
      "還剩下幾節是空的"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 9,
        "take": 4
      }
    ],
    "answer": "9-4=5",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 4,
      "expected": 5
    },
    "steps3": [
      "① 全部 9 節減掉有載貨物的 4 節，剩下的就是空的車廂。",
      "② 9 － 4 ＝ 5，剩下 5 節車廂是空的！"
    ],
    "parentTip": "部分與全部的減法練習。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "罐子裡有 2 顆軟糖和 8 顆巧克力，軟糖比巧克力少幾顆？請排出減法算式。",
    "keywordsHighlight": [
      "2 顆軟糖",
      "8 顆巧克力",
      "少幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 8,
        "bottomCount": 2,
        "topLabel": "巧克力",
        "bottomLabel": "軟糖"
      }
    ],
    "answer": "8-2=6",
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 2,
      "expected": 6
    },
    "steps3": [
      "① 比誰少幾顆，用大數減小數。",
      "② 8 － 2 ＝ 6，軟糖比巧克力少 6 顆。"
    ],
    "parentTip": "切勿順著文字寫成 2－8，減法要大數放前面。",
    "answerSource": "official_pdf"
  },
  {
    "id": "108_HOUDE-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "108_houde",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "一盒雞蛋有 5 顆，媽媽買了 2 盒，一共有幾顆蛋？請排出加法算式。",
    "keywordsHighlight": [
      "一盒 5 顆",
      "買了 2 盒",
      "一共有"
    ],
    "visuals": [],
    "answer": "5+5=10",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 5,
      "expected": 10
    },
    "steps3": [
      "① 1 盒有 5 顆，買了 2 盒就是 5 顆加上 5 顆。",
      "② 5 ＋ 5 ＝ 10，一共有 10 顆蛋！"
    ],
    "parentTip": "遇到「一盒 5 顆，買 2 盒」別寫成 5＋2 喔！要畫圖確認有兩份 5。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "心算快答：6＋2＝（　）、0＋3＝（　）、10－7＝（　）、9－1＝（　），依序是哪一組？",
    "keywordsHighlight": [
      "0＋3",
      "10－7"
    ],
    "visuals": [],
    "options": [
      "8、3、3、8",
      "8、0、3、8",
      "8、3、4、8"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 7,
      "expected": 3
    },
    "steps3": [
      "① 6＋2＝8、0＋3＝3（0 加任何數不變）。",
      "② 10－7＝3、9－1＝8。",
      "③ 所以依序是 8、3、3、8！"
    ],
    "parentTip": "確認孩子遇到 0 的加法不會寫成 0。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看看這個時鐘，短針指著哪一個數字？（長針指在 12，現在是 8 點鐘）",
    "keywordsHighlight": [
      "短針指著"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 8,
        "m": 0
      }
    ],
    "options": [
      "① 6",
      "② 8",
      "③ 10",
      "④ 12"
    ],
    "answer": 1,
    "check": {
      "kind": "clock",
      "h": 8,
      "m": 0
    },
    "steps3": [
      "① 長的細針（藍針）指著 12。",
      "② 較粗較短的針（紅針）正指著 8。",
      "③ 所以短針指著 ② 8！"
    ],
    "parentTip": "區分短針（時針）和長針（分針），別把兩針看反囉。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "琪琪每天晚上 10 點鐘上床睡覺，下列哪一個時鐘的描述是「晚上 10 點鐘」？",
    "keywordsHighlight": [
      "10 點鐘"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 10,
        "m": 0
      }
    ],
    "options": [
      "長針指 12、短針指 10",
      "長針指 10、短針指 12",
      "長針指 6、短針在 10 和 11 中間",
      "長針指 12、短針指 9"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 10,
      "m": 0
    },
    "steps3": [
      "① 「10 點鐘」是整點，長針必須指著 12。",
      "② 短針必須指著 10（如上方圖示，原卷鐘面 ③）。",
      "③ 注意「長針指 10、短針指 12」是錯的（12 點 50 分不在一年級範圍，是長短針畫反的陷阱）！"
    ],
    "parentTip": "考題常把長短針故意對調，一定要記住「短針指幾點、長針指 12」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "現在是下午 3 點鐘，短針會指著哪一個數字？",
    "keywordsHighlight": [
      "3 點鐘",
      "短針"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "options": [
      "① 12",
      "② 3",
      "③ 9",
      "④ 2"
    ],
    "answer": 1,
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 0
    },
    "steps3": [
      "① 整點 3 點鐘時，長針指著 12。",
      "② 短針（時針）會指著數字 3！",
      "③ 選 ② 3。"
    ],
    "parentTip": "請孩子在腦中想一想時鐘 3 點的樣子再選。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖數一數，哪一個的數量「最多」？",
    "keywordsHighlight": [
      "數量最多"
    ],
    "image": "images/exams/110_guangxing_q_items.png",
    "visuals": [],
    "options": [
      "① 果汁",
      "② 麵包",
      "③ 蘋果",
      "④ 糖果"
    ],
    "answer": 3,
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 一種一種數清楚：果汁有 6 瓶、麵包有 5 個、蘋果有 5 顆。",
      "② 再數糖果：1、2、3、4、5、6、7、8，共有 8 顆！",
      "③ 8 最大，所以數量最多的是 ④ 糖果！"
    ],
    "parentTip": "提醒孩子糖果圖案較小又斜排，要點一個做一個記號以免漏數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "車上有 10 個人，3 個人下車後，車上還剩下幾個人？",
    "keywordsHighlight": [
      "10 個人",
      "3 個人下車",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 3
      }
    ],
    "options": [
      "① 3 個人",
      "② 5 個人",
      "③ 6 個人",
      "④ 7 個人"
    ],
    "answer": 3,
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 3,
      "expected": 7
    },
    "steps3": [
      "① 下車表示人數變少，用減法。",
      "② 10 － 3 ＝ 7。",
      "③ 車上還剩下 ④ 7 個人！"
    ],
    "parentTip": "10 可以分成 3 和 7，利用 10 的分合馬上算出答案。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖片裡用格子畫出的四條繩子，哪一條繩子「最短」？",
    "keywordsHighlight": [
      "哪一條繩子最短"
    ],
    "image": "images/exams/110_guangxing_q_ropes.png",
    "visuals": [],
    "options": [
      "① 號繩子",
      "② 號繩子",
      "③ 號捲捲繩子",
      "④ 號繩子"
    ],
    "answer": 3,
    "steps3": [
      "① ③ 號繩子繞了好幾圈，拉直會最長；② 號也很長。",
      "② 比較直直的 ① 號和 ④ 號：仔細數格子，④ 號的格子數最少，頭尾也最短！",
      "③ 所以 ④ 號繩子最短！"
    ],
    "parentTip": "除了目測頭尾，還可以教孩子數格子數（① 有 11 格、④ 有 9 格）。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按順序接龍：7 — 8 — 9 — ◇，◇ 裡應該要填入哪一個數字？",
    "keywordsHighlight": [
      "7",
      "8",
      "9"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          7,
          8,
          9,
          null
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "① 3",
      "② 5",
      "③ 6",
      "④ 10"
    ],
    "answer": 3,
    "check": {
      "kind": "seq",
      "expected": 10
    },
    "steps3": [
      "① 7、8、9 是順著往後數，每次多 1。",
      "② 9 再多 1 就是 10，選 ④ 10！"
    ],
    "parentTip": "基礎數序，建立孩子順數自信。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "有 3 隻小鳥，還要飛來幾隻小鳥，合起來才會是 7 隻小鳥？",
    "keywordsHighlight": [
      "3 隻",
      "還要幾隻",
      "合起來 7 隻"
    ],
    "visuals": [],
    "options": [
      "① 2 隻",
      "② 3 隻",
      "③ 4 隻",
      "④ 5 隻"
    ],
    "answer": 2,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 4,
      "expected": 7
    },
    "steps3": [
      "① 已經有 3 隻，從 3 接著往上數到 7：4、5、6、7，一共數了 4 隻！",
      "② 也可以算 7 － 3 ＝ 4。",
      "③ 還要 ③ 4 隻小鳥！"
    ],
    "parentTip": "用「往上數數看數了幾根手指頭」能輕鬆解出括號在中間的題目。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "下面哪一個算式的結果和其他不一樣？",
    "keywordsHighlight": [
      "結果和其他不一樣"
    ],
    "visuals": [],
    "options": [
      "① 3＋5",
      "② 4＋4",
      "③ 1＋7",
      "④ 6＋3"
    ],
    "answer": 3,
    "check": {
      "kind": "add",
      "a": 6,
      "b": 3,
      "expected": 9
    },
    "steps3": [
      "① 把四個算式全部算出來：3＋5＝8、4＋4＝8、1＋7＝8。",
      "② 只有 ④ 6＋3＝9。",
      "③ 9 跟大家的 8 不一樣，選 ④！"
    ],
    "parentTip": "這類題要每一個選項都算完寫在旁邊比對，不能偷懶只算前兩個。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數字「19」的國語讀法怎麼讀？",
    "keywordsHighlight": [
      "19",
      "怎麼讀"
    ],
    "visuals": [],
    "options": [
      "① ㄧ ㄕˊ ㄐㄧㄡˇ",
      "② ㄧ ㄐㄧㄡˇ",
      "③ ㄕˊ ㄦˋ",
      "④ ㄕˊ ㄐㄧㄡˇ"
    ],
    "answer": 3,
    "check": {
      "kind": "count",
      "expected": 19
    },
    "steps3": [
      "① 「19」是 1 個十和 9 個一，讀作「十九」（ㄕˊ ㄐㄧㄡˇ）。",
      "② 不需要唸出「一十九」（那是兩百以上才需要的唸法，如一百一十九）！",
      "③ 所以選 ④ ㄕˊ ㄐㄧㄡˇ！"
    ],
    "parentTip": "小一常考「10～19 的讀法」，要強調讀成「十幾」，不是「一十幾」或「一幾」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "掛勾上有 1 隻藍色手套和 4 隻粉紅色手套，共有幾隻手套？請排出算式。",
    "keywordsHighlight": [
      "1 隻",
      "4 隻",
      "共有"
    ],
    "visuals": [],
    "answer": "1+4=5",
    "check": {
      "kind": "add",
      "a": 1,
      "b": 4,
      "expected": 5
    },
    "steps3": [
      "① 藍色 1 隻和粉紅色 4 隻合起來，用加法。",
      "② 1 ＋ 4 ＝ 5。",
      "③ 共有 5 隻手套！"
    ],
    "parentTip": "簡單應用題，確認單位寫對。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "詠安有 8 個小饅頭，早上吃掉 3 個後，詠安還有幾個小饅頭？請排出算式。",
    "keywordsHighlight": [
      "8 個",
      "吃掉 3 個",
      "還有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 3
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 吃掉 3 個變少了，用減法。",
      "② 8 － 3 ＝ 5。",
      "③ 還有 5 個小饅頭！"
    ],
    "parentTip": "請孩子檢查減法算式是否從原來的 8 開始減。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "姐姐原本有 8 枝筆，她又買了 2 枝，姐姐現在一共有幾枝筆？請排出算式。",
    "keywordsHighlight": [
      "原本有 8 枝",
      "又買了 2 枝",
      "一共有"
    ],
    "visuals": [],
    "answer": "8+2=10",
    "check": {
      "kind": "add",
      "a": 8,
      "b": 2,
      "expected": 10
    },
    "steps3": [
      "① 又買了表示變多了，用加法。",
      "② 8 ＋ 2 ＝ 10。",
      "③ 一共有 10 枝筆！"
    ],
    "parentTip": "8 和 2 是湊十好朋友。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "爸爸買了 6 枝冰棒回家，弟弟吃了 3 枝，現在家裡還剩幾枝冰棒？請排出算式。",
    "keywordsHighlight": [
      "6 枝",
      "吃了 3 枝",
      "還剩"
    ],
    "visuals": [],
    "answer": "6-3=3",
    "check": {
      "kind": "sub",
      "a": 6,
      "b": 3,
      "expected": 3
    },
    "steps3": [
      "① 吃掉 3 枝用減法。",
      "② 6 － 3 ＝ 3。",
      "③ 還剩 3 枝冰棒。"
    ],
    "parentTip": "3 和 3 合起來是 6，所以 6－3＝3。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "圖形題：下面哪兩組說法全部都對？（回想這三個立體形體：圓柱、長方體、球；還有「線」的題目）",
    "keywordsHighlight": [
      "曲線",
      "直線",
      "彎彎的面"
    ],
    "visuals": [],
    "options": [
      "圓柱和球有彎彎的面；線段直直的才叫直線",
      "只有球有彎彎的面；繞圈的線是直線",
      "長方體和圓柱有彎彎的面"
    ],
    "answer": 0,
    "steps3": [
      "① 打結繞圈的是曲線，拿直尺對得直直的是直線。",
      "② 圓柱的側面與球整個面都是彎彎的面；長方體 6 個面都是平平的！",
      "③ 第一個選項兩個觀念全部正確！"
    ],
    "parentTip": "結合廣興卷五、2 與五、3 的觀念：區分直線／曲線與平面／曲面。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把「比 18 大」的數字全部點選出來！",
    "keywordsHighlight": [
      "比 18 大"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "10",
        "label": "10",
        "emoji": ""
      },
      {
        "id": "12",
        "label": "12",
        "emoji": ""
      },
      {
        "id": "19",
        "label": "19",
        "emoji": ""
      },
      {
        "id": "14",
        "label": "14",
        "emoji": ""
      },
      {
        "id": "21",
        "label": "21",
        "emoji": ""
      }
    ],
    "answer": [
      "19",
      "21"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 一個一個跟 18 比大小：10＜18、12＜18、14＜18。",
      "② 19 比 18 多 1，21 已經到 2 個十了，都比 18 大！",
      "③ 點選 19 和 21。"
    ],
    "parentTip": "讓孩子一個一個念出來判斷要不要選。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "有 13 個小朋友、15 顆排球、10 顆籃球。1 個人拿 1 顆「籃球」，籃球夠不夠？",
    "keywordsHighlight": [
      "13 個小朋友",
      "10 顆籃球",
      "籃球夠不夠"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 13,
        "bottomCount": 10,
        "topLabel": "小朋友",
        "bottomLabel": "籃球"
      }
    ],
    "options": [
      "不夠（10 比 13 少）",
      "夠（排球有 15 顆）",
      "剛剛好一樣多"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 10
    },
    "steps3": [
      "① 先看題目最後問的是「籃球」夠不夠，15 顆排球是多餘資訊喔！",
      "② 小朋友有 13 個，籃球只有 10 顆。",
      "③ 10 比 13 小，還少 3 顆籃球，所以「不夠」！"
    ],
    "parentTip": "標準多餘資訊大陷阱！很多小朋友看到 15＞13 就選「夠」，沒注意到那是排球不是籃球。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "8 瓶果汁分成兩堆，左邊有 3 瓶，右邊箱子（？）裡有幾瓶？請用分與合算式（3＋5＝8 或 8－3＝5）或先想想：如果問兩位小朋友氣球左 2 顆、右 3 顆合起來多少，請排出 2＋3＝5 的算式；此題我們改問：8 瓶果汁拿走 3 瓶，還剩幾瓶？",
    "keywordsHighlight": [
      "8 瓶",
      "分成兩堆",
      "3 瓶"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 3
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 全部 8 瓶分成 3 瓶和幾瓶，用 8 － 3 ＝ 5。",
      "② 檢查看看：3 瓶和 5 瓶合起來剛好 8 瓶！",
      "③ 問號裡是 5 瓶。"
    ],
    "parentTip": "用減法來求「分成兩堆的另一堆是多少」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖數數看：圖畫中的正方形、長方形、三角形、圓形各有多少個？",
    "keywordsHighlight": [
      "正方形",
      "長方形",
      "三角形",
      "圓形"
    ],
    "image": "images/exams/110_guangxing_q_train.png",
    "visuals": [],
    "options": [
      "正方形 2 個、長方形 3 個、三角形 2 個、圓形 4 個",
      "正方形 3 個、長方形 2 個、三角形 2 個、圓形 4 個",
      "正方形 2 個、長方形 4 個、三角形 2 個、圓形 4 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 正方形 2 個：上方煙囪頂蓋 1 個、右邊車頭窗戶 1 個。",
      "② 長方形 3 個：最左邊 2 個直長方形 ＋ 中間大長方形 1 個。",
      "③ 三角形 2 個（頂端與車頭前），圓形輪子 4 個！"
    ],
    "parentTip": "請孩子在四種形狀中先從最容易的圓形（4 個）和三角形（2 個）數起，再用排除法找正方形與長方形。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小朋友排隊等公車（左邊是站牌），請問「拿氣球的小朋友」排在從左邊數起第幾個？也可以說是從右邊數起第幾個？",
    "keywordsHighlight": [
      "拿氣球",
      "從左邊數起",
      "從右邊數起"
    ],
    "image": "images/exams/110_guangxing_q_bus_queue.png",
    "visuals": [],
    "options": [
      "從左邊數起第 2 個，從右邊數起第 3 個",
      "從左邊數起第 3 個，從右邊數起第 2 個",
      "從左邊數起第 2 個，從右邊數起第 2 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 總共有 4 位小朋友在等車。",
      "② 從「左」邊站牌方向開始數：1 吊帶褲、2 拿氣球女孩！",
      "③ 從「右」邊方向開始數：1、2、3 拿氣球女孩！"
    ],
    "parentTip": "同一位小朋友從不同方向數，位置號碼會不同喔！",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_GUANGXING-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看麵包盤圖片：一盤本來共有幾個麵包？志清吃掉幾個（畫掉的）？盤子裡還有幾個麵包？請排出減法算式。",
    "keywordsHighlight": [
      "一盤有",
      "吃掉",
      "還有"
    ],
    "image": "images/exams/110_guangxing_q_bread.png",
    "visuals": [],
    "answer": "10-6=4",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 6,
      "expected": 4
    },
    "steps3": [
      "① 先數全部（沒畫掉＋畫掉的）：一共 10 個麵包。",
      "② 數有斜線畫掉（吃掉）的：1、2、3、4、5、6，共吃掉 6 個。",
      "③ 10 － 6 ＝ 4，盤子裡還有 4 個麵包！"
    ],
    "parentTip": "看畫掉圖寫算式時，最前面的數字一定要填「原本的全部（10個）」，不是還沒吃的 4 個喔。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "match_pairs",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "把左邊和右邊答案相同的算式，配成對連起來（得數分別是 5、8、4）！",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "3 ＋ 2"
        },
        {
          "id": "l2",
          "label": "4 ＋ 4"
        },
        {
          "id": "l3",
          "label": "0 ＋ 4"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "10 － 5"
        },
        {
          "id": "r2",
          "label": "8 － 0"
        },
        {
          "id": "r3",
          "label": "6 － 2"
        }
      ]
    },
    "answer": {
      "l1": "r1",
      "l2": "r2",
      "l3": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 左邊：3＋2＝5、4＋4＝8、0＋4＝4。",
      "② 右邊：10－5＝5、8－0＝8、6－2＝4。",
      "③ 把同樣是 5、8、4 的兩邊配對連起來！"
    ],
    "parentTip": "遇到 0＋4 與 8－0 提醒孩子數字加 0 或減 0 都保持原樣。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "小動物時鐘連出正確時刻！注意每個半點時鐘的短針位置。",
    "keywordsHighlight": [
      "連出正確的時刻"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "短針指 6、長針指 12"
        },
        {
          "id": "l2",
          "label": "短針在 11 和 12 中間、長針指 6"
        },
        {
          "id": "l3",
          "label": "短針在 12 和 1 中間、長針指 6"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "12 點半"
        },
        {
          "id": "r2",
          "label": "6 點鐘"
        },
        {
          "id": "r3",
          "label": "11 點半"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r3",
      "l3": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 長針指 12、短針指 6 ➔ 6 點鐘！",
      "② 短針在 11 和 12 中間、長針指 6 ➔ 還沒到 12，所以是 11 點半！",
      "③ 短針在 12 和 1 中間、長針指 6 ➔ 剛過 12 還沒到 1，所以是 12 點半！"
    ],
    "parentTip": "11 點半和 12 點半緊鄰交界，是最棒的辨識練習題。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比較大小：(1) 「25、15、5」最大與最小各是誰？ (2) 「13、16、19」最大與最小各是誰？",
    "keywordsHighlight": [
      "最大的",
      "最小的"
    ],
    "visuals": [],
    "options": [
      "(1) 最大 25、最小 5；(2) 最大 19、最小 13",
      "(1) 最大 15、最小 5；(2) 最大 19、最小 16",
      "(1) 最大 25、最小 15；(2) 最大 16、最小 13"
    ],
    "answer": 0,
    "steps3": [
      "① 「25、15、5」中：25 有 2 個十最大，5 不滿十最小。",
      "② 「13、16、19」十位都是 1，看個位：9＞6＞3，所以最大 19、最小 13。"
    ],
    "parentTip": "先比十位再比個位，就能快速找出最大與最小。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比比看，在「24、21、27」裡最大的數打 ○，最小的數打 √；在「28、30、20」裡最大是誰、最小是誰？",
    "keywordsHighlight": [
      "最大的數",
      "最小的數"
    ],
    "visuals": [],
    "options": [
      "27 最大、21 最小；30 最大、20 最小",
      "24 最大、21 最小；30 最大、28 最小",
      "27 最大、24 最小；28 最大、20 最小"
    ],
    "answer": 0,
    "steps3": [
      "① 24、21、27 十位都是 2，比個位：7＞4＞1 ➔ 最大 27、最小 21。",
      "② 28、30、20 中：30 有 3 個十最大；28 和 20 比個位，0 比 8 小 ➔ 最小 20。"
    ],
    "parentTip": "請孩子在心裡唸一次排序，確保看清楚最大跟最小的標記。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照順序填填看：倒數「17 — （甲） — （乙） — 14 — （丙） — 12」與順數「10 — 11 — （丁） — 13 — 14 — 15」。",
    "keywordsHighlight": [
      "17",
      "14",
      "12",
      "10",
      "15"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          17,
          null,
          null,
          14,
          null,
          12
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "甲＝16、乙＝15、丙＝13、丁＝12",
      "甲＝15、乙＝16、丙＝13、丁＝12",
      "甲＝16、乙＝15、丙＝11、丁＝12"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 16
    },
    "steps3": [
      "① 上排從 17 倒數到 12：17、16、15、14、13、12。",
      "② 下排從 10 順數到 15：10、11、12、13、14、15。",
      "③ 甲＝16、乙＝15、丙＝13、丁＝12！"
    ],
    "parentTip": "順數和倒數放一起考，先看數字是變大還是變小。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "按照事情發生的先後順序，由早到晚排好 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "a",
        "label": "☀️ 起床"
      },
      {
        "id": "b",
        "label": "🍞 在家吃早餐"
      },
      {
        "id": "c",
        "label": "🎒 出門上學"
      },
      {
        "id": "d",
        "label": "📚 上課"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 早上先從床上「起床」（1），再「在家吃早餐」（2）。",
      "② 吃飽了「出門上學」（3），進教室「上課」（4）。"
    ],
    "parentTip": "注意「在家吃早餐」和「出門上學」的前後關係。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看這個時鐘，長針指著（　），短針指著（　），是幾點鐘？",
    "keywordsHighlight": [
      "長針指著",
      "短針指著"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "options": [
      "長針指著 12，短針指著 3，是 3 點鐘",
      "長針指著 3，短針指著 12，是 3 點鐘",
      "長針指著 12，短針指著 3，是 12 點鐘"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 0
    },
    "steps3": [
      "① 長長細細的針指在 12，短短粗粗的針指在 3。",
      "② 所以是 3 點鐘！"
    ],
    "parentTip": "讀題時要注意長針空格和短針空格的先後順序。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看這個半點時鐘：短針指在 5 和 6 的中間，長針指著 6，現在是幾點半？",
    "keywordsHighlight": [
      "5 和 6 的中間",
      "長針指著 6"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 5,
        "m": 30,
        "highlightRange": [
          5,
          6
        ]
      }
    ],
    "options": [
      "5 點半（長針指著 6）",
      "6 點半（長針指著 6）",
      "5 點半（長針指著 12）"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 5,
      "m": 30
    },
    "steps3": [
      "① 半點時，長針一定指著 6！",
      "② 短針在 5 和 6 的中間，還沒走到 6，所以讀 5 點半。"
    ],
    "parentTip": "備註：原參考紅筆影本曾將長針空格筆誤寫成 12，原鐘面長針確指 6，正解為「長針指著 6，5 點半」。",
    "pdfErrataNote": "110 新生手寫參考卷三、2(2) 長針欄位紅筆筆誤寫 12，原圖長針指 6，正解為 6（5 點半）。",
    "answerSource": "self_verified"
  },
  {
    "id": "110_XINSHENG-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小朋友排隊拿玩具，小高排在第 15 位。看圖往右數：秋秋是第幾位？戴眼鏡的小朋友是第幾位？他前面一共有幾個人？",
    "keywordsHighlight": [
      "第 15 位",
      "戴眼鏡",
      "前面一共有幾個人"
    ],
    "image": "images/exams/110_xinsheng_q_toys_queue.png",
    "visuals": [],
    "options": [
      "秋秋第 16 位；戴眼鏡第 18 位，他前面有 17 個人",
      "秋秋第 16 位；戴眼鏡第 18 位，他前面有 18 個人",
      "秋秋第 16 位；戴眼鏡第 19 位，他前面有 18 個人"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 17
    },
    "steps3": [
      "① 沿著隊伍從小高（第 15 位）往後點名：秋秋第 16 位、綁辮子第 17 位、戴眼鏡第 18 位！",
      "② 戴眼鏡排在第 18 位，表示他前面排了第 1～17 位，共有 17 個人！"
    ],
    "parentTip": "問「他前面有幾個人」不要忘記扣掉他自己，要從 18 減 1 變成 17 個人！",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小狗有 4 隻，小貓有 3 隻，小狗比小貓多幾隻？請排出算式。",
    "keywordsHighlight": [
      "4 隻",
      "3 隻",
      "多幾隻"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 4,
        "bottomCount": 3,
        "topLabel": "小狗",
        "bottomLabel": "小貓"
      }
    ],
    "answer": "4-3=1",
    "check": {
      "kind": "cmp_diff",
      "a": 4,
      "b": 3,
      "expected": 1
    },
    "steps3": [
      "① 先畫 ○ 一對一比比看：小狗多出 1 個 ○。",
      "② 4 － 3 ＝ 1，小狗多 1 隻。"
    ],
    "parentTip": "「誰比誰多幾隻」要用減法，大數減小數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "蜜蜂有 2 隻，蝴蝶有 7 隻，蜜蜂比蝴蝶少幾隻？請排出算式。",
    "keywordsHighlight": [
      "2 隻",
      "7 隻",
      "少幾隻"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 2,
        "topLabel": "蝴蝶",
        "bottomLabel": "蜜蜂"
      }
    ],
    "answer": "7-2=5",
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 蜜蜂 2 隻、蝴蝶 7 隻，算少幾隻要用減法，把大數 7 放前面！",
      "② 7 － 2 ＝ 5，蜜蜂少 5 隻。"
    ],
    "parentTip": "防止反寫成 2－7！先找比較多的蝴蝶 7 減去比較少的蜜蜂 2。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "一盒雞蛋有 8 顆，打破 4 顆，剩下幾顆？請排出算式。",
    "keywordsHighlight": [
      "8 顆",
      "打破 4 顆",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 4
      }
    ],
    "answer": "8-4=4",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 4,
      "expected": 4
    },
    "steps3": [
      "① 打破 4 顆就是少掉 4 顆，用減法。",
      "② 8 － 4 ＝ 4，剩下 4 顆雞蛋。"
    ],
    "parentTip": "畫出 8 個 ○，畫掉 4 個就可以看到剩下 4 個。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "青青有 6 枝筆，心心有 4 枝筆，兩人共有幾枝筆？請排出算式。",
    "keywordsHighlight": [
      "6 枝",
      "4 枝",
      "共有"
    ],
    "visuals": [],
    "answer": "6+4=10",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 4,
      "expected": 10
    },
    "steps3": [
      "① 問「兩人共有幾枝」，把兩個人的筆合起來用加法。",
      "② 6 ＋ 4 ＝ 10，共有 10 枝鉛筆！"
    ],
    "parentTip": "6 和 4 湊起來剛剛好是 10。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "阿吉老師原來有 4 顆蘋果，校長又給他 3 顆，阿吉老師現在有幾顆蘋果？請排出算式。",
    "keywordsHighlight": [
      "原來有 4 顆",
      "又給他 3 顆",
      "現在有"
    ],
    "visuals": [],
    "answer": "4+3=7",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 3,
      "expected": 7
    },
    "steps3": [
      "① 又得到 3 顆，蘋果變多了用加法。",
      "② 4 ＋ 3 ＝ 7，現在有 7 顆蘋果。"
    ],
    "parentTip": "從 4 接著數 3 個：5、6、7。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "投籃比賽，阿朋投進 6 顆，小友投進 0 顆，阿朋和小友共投進幾顆？請排出算式。",
    "keywordsHighlight": [
      "6 顆",
      "0 顆",
      "共投進"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 6,
        "right": 0,
        "leftLabel": "阿朋",
        "rightLabel": "小友"
      }
    ],
    "answer": "6+0=6",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 0,
      "expected": 6
    },
    "steps3": [
      "① 小友投進 0 顆，兩個人合起來是 6 加 0。",
      "② 6 ＋ 0 ＝ 6，共投進 6 顆！"
    ],
    "parentTip": "0 的加法練習，6＋0 不會變多也不會變成 0。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "紙筆練習：蜜蜂有 2 隻，蝴蝶有 7 隻。請在白紙上畫 ○ 並用一對一連連看，找出蜜蜂比蝴蝶少幾隻。",
    "keywordsHighlight": [
      "畫 ○",
      "一對一",
      "少幾隻"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 2,
        "topLabel": "蝴蝶",
        "bottomLabel": "蜜蜂"
      }
    ],
    "answer": "蝴蝶畫 7 個 ○、蜜蜂畫 2 個 ○，對齊連起來，多出 5 個 ○（7－2＝5）。",
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 第一排先寫「蜜蜂：○○」。",
      "② 第二排對齊寫「蝴蝶：○○○○○○○」，前面 2 個畫線連起來。",
      "③ 沒連到線的有 5 個，所以少 5 隻！"
    ],
    "parentTip": "紙筆畫圖題最重要的是「上下排的 ○ 要一個對準一個排整齊」，才不會數錯！",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數一數排隊拿玩具的小朋友：小高是第 15 位，如果算到最後一位（圖中最右邊第 7 個小朋友），最後一位是第幾位？",
    "keywordsHighlight": [
      "第 15 位",
      "最後一位"
    ],
    "image": "images/exams/110_xinsheng_q_toys_queue.png",
    "visuals": [],
    "options": [
      "第 21 位",
      "第 20 位",
      "第 22 位"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 21
    },
    "steps3": [
      "① 從小高第 15 位一個一個往右數：15(小高)、16(秋秋)、17、18(戴眼鏡)、19、20、21！",
      "② 最後一位小朋友是第 21 位！"
    ],
    "parentTip": "帶孩子實地延續圖片做 15 到 21 的計數練習。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "這張考卷第一大題有一組「7－3」的算式，下面哪一個算式跟 7－3 的答案一樣大？",
    "keywordsHighlight": [
      "7－3",
      "答案一樣大"
    ],
    "visuals": [],
    "options": [
      "0＋4",
      "10－5",
      "8－0"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 3,
      "expected": 4
    },
    "steps3": [
      "① 先算 7 － 3 ＝ 4。",
      "② 比比看選項：0＋4＝4、10－5＝5、8－0＝8。",
      "③ 0＋4 和 7－3 答案一樣都是 4！"
    ],
    "parentTip": "建立加減跨運算找等值算式的能力。",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "時鐘畫針挑戰：請在白紙的空白鐘面上畫出「11 點半」的短針和長針，再打開看答案對不對！",
    "keywordsHighlight": [
      "11 點半",
      "短針和長針"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "blank",
        "h": 11,
        "m": 30
      }
    ],
    "answer": "短針畫在 11 和 12 的中間，長針畫得長一點並指著 6。",
    "steps3": [
      "① 「半點」的長針（藍針）要畫長一點，直直往下指著 6。",
      "② 短針（紅針）畫短一點，放在 11 和 12 的正中間！",
      "③ 千萬不要正正指在 11 或 12 上喔！"
    ],
    "parentTip": "請孩子自己檢查「短針有沒有比較短？有沒有歪向 11 和 12 的中間？」",
    "answerSource": "official_pdf"
  },
  {
    "id": "110_XINSHENG-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "110_xinsheng",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把數列接下去：如果從 17 倒數（17、16、15、14、13、12）再多往後倒數 3 個數，會數到哪裡？",
    "keywordsHighlight": [
      "12",
      "再往後倒數 3 個數"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          14,
          13,
          12,
          null,
          null,
          null
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "11、10、9",
      "13、14、15",
      "11、9、8"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 9
    },
    "steps3": [
      "① 從 12 往後倒數 3 個，每次減 1。",
      "② 12 → 11 → 10 → 9！",
      "③ 會依序數到 11、10、9！"
    ],
    "parentTip": "從 12 倒數經過 10 退到個位數 9，是非常好的數感訓練。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "美美到學校上課，下面哪一件事情會「最先」發生？",
    "keywordsHighlight": [
      "最先發生"
    ],
    "visuals": [],
    "options": [
      "① 進入教室",
      "② 放下書包",
      "③ 走進校門",
      "④ 抄聯絡簿"
    ],
    "answer": 2,
    "steps3": [
      "① 每天早上來到學校，第一步一定是先「走進校門」（③）。",
      "② 接著才走到班上進入教室（①）、放下書包（②），最後抄聯絡簿（④）。",
      "③ 所以最先發生的是 ③ 走進校門！"
    ],
    "parentTip": "請孩子回想自己每天上學的動作順序。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "哪一組數字「由大到小」的順序是正確的？",
    "keywordsHighlight": [
      "由大到小"
    ],
    "visuals": [],
    "options": [
      "① 7，8，9",
      "② 25，22，24",
      "③ 15，13，14",
      "④ 20，19，18"
    ],
    "answer": 3,
    "steps3": [
      "① 「由大到小」要越來越小（倒數）。",
      "② ① 7,8,9 是越來越大；② 25,22,24 和 ③ 15,13,14 跳亂了。",
      "③ 只有 ④ 20，19，18 是正確由大到小！"
    ],
    "parentTip": "確認孩子有看清楚題目是「由大到小」還是「由小到大」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "走廊有 10 個人在排隊，嘉雯排在第 8 個，她的「後面」有幾個人？",
    "keywordsHighlight": [
      "10 個人",
      "排在第 8 個",
      "後面有幾個人"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "single_ordinal",
        "direction": "left",
        "k": 8,
        "total": 10
      }
    ],
    "options": [
      "① 2 個人",
      "② 7 個人",
      "③ 9 個人",
      "④ 10 個人"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 8,
      "expected": 2
    },
    "steps3": [
      "① 全部共有 10 個人，從頭到嘉雯一共有 8 個人。",
      "② 嘉雯「後面」剩下的是第 9 個和第 10 個。",
      "③ 10 － 8 ＝ 2，後面還有 ① 2 個人！"
    ],
    "parentTip": "區分「前面有幾個（8－1＝7）」與「後面有幾個（10－8＝2）」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "時鐘現在是 3 點鐘，長針再走「半圈」後，是什麼時候？",
    "keywordsHighlight": [
      "3 點鐘",
      "長針再走半圈"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "options": [
      "① 2 點半",
      "② 3 點鐘",
      "③ 3 點半",
      "④ 4 點鐘"
    ],
    "answer": 2,
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 0
    },
    "steps3": [
      "① 現在是 3 點鐘，長針在 12。",
      "② 長針再走「半圈」會從 12 走到 6，也就是過了半小時。",
      "③ 3 點過半小時就是 ③ 3 點半！"
    ],
    "parentTip": "長針走半圈＝半小時（30分），鐘面會變成「幾點半」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "老師有 6 份禮物，分給 10 個小朋友，一個人分 1 份禮物，禮物夠不夠？",
    "keywordsHighlight": [
      "6 份",
      "10 個小朋友",
      "夠不夠"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 10,
        "bottomCount": 6,
        "topLabel": "小朋友",
        "bottomLabel": "禮物"
      }
    ],
    "options": [
      "① 夠，多 4 份",
      "② 夠，少 4 份",
      "③ 不夠，多 4 份",
      "④ 不夠，少 4 份"
    ],
    "answer": 3,
    "check": {
      "kind": "cmp_diff",
      "a": 10,
      "b": 6,
      "expected": 4
    },
    "steps3": [
      "① 10 個小朋友需要 10 份禮物，老師只有 6 份，6 比 10 小 ➔ 不夠！",
      "② 再算差幾份：10 － 6 ＝ 4。",
      "③ 所以是 ④ 不夠，少 4 份！"
    ],
    "parentTip": "看清楚選項，「不夠」就一定搭配「少幾份」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照順序填填看：（甲） — （乙） — 21 — （丙） — 23 — 24，空格要填什麼數字？",
    "keywordsHighlight": [
      "按照順序",
      "21",
      "23",
      "24"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          null,
          null,
          21,
          null,
          23,
          24
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "甲＝19、乙＝20、丙＝22",
      "甲＝20、乙＝19、丙＝22",
      "甲＝20、乙＝21、丙＝22"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 19
    },
    "steps3": [
      "① 看右邊 23 → 24，數字越來越小往左邊走（往右越來越大）。",
      "② 21 和 23 中間是 22（丙＝22）。",
      "③ 從 21 往前倒數兩個：20、19 ➔ 甲＝19、乙＝20！"
    ],
    "parentTip": "跨過 20 往前倒數到 19 是小一生常錯點，請多覆誦「19、20、21」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "霆鋒這幾天看一本故事書，他今天「準備開始看第 25 頁」。(1) 霆鋒已經看完幾頁？(2) 承上題，霆鋒今天看了 3 頁，是看到第幾頁？",
    "keywordsHighlight": [
      "準備開始看第 25 頁",
      "已經看完",
      "看了 3 頁"
    ],
    "visuals": [],
    "options": [
      "已經看完 24 頁；今天看到第 27 頁",
      "已經看完 25 頁；今天看到第 28 頁",
      "已經看完 24 頁；今天看到第 28 頁"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 27
    },
    "steps3": [
      "① 今天「正要看」第 25 頁，表示第 25 頁還沒看，前面已經看完第 1～24 頁（24 頁）！",
      "② 今天從第 25 頁開始看 3 頁，用手指點出來：第 25 頁、第 26 頁、第 27 頁！",
      "③ 所以看完 24 頁，今天看到第 27 頁！（很多人會誤算 25＋3＝28，超容易錯！）"
    ],
    "parentTip": "超經典閱讀頁數大魔王題！叫孩子伸出 3 根手指頭唸：「25、26、27」，不要直接 25＋3！",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比 4 大，比 6 小的數是哪一個？",
    "keywordsHighlight": [
      "比 4 大",
      "比 6 小"
    ],
    "visuals": [],
    "options": [
      "3",
      "5",
      "7"
    ],
    "answer": 1,
    "check": {
      "kind": "seq",
      "expected": 5
    },
    "steps3": [
      "① 數數看：4、5、6。",
      "② 在 4 和 6 中間、比 4 大又比 6 小的數就是 5！"
    ],
    "parentTip": "輕鬆題，確認孩子看懂「比…大、比…小」的夾擠概念。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "有 11 根香蕉，吃掉一根，剩下（　）根；再吃掉一根，剩下（　）根？",
    "keywordsHighlight": [
      "11 根",
      "吃掉一根",
      "再吃掉一根"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          11,
          null,
          null
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "剩下 10 根；再吃掉剩 9 根",
      "剩下 10 根；再吃掉剩 8 根",
      "剩下 9 根；再吃掉剩 8 根"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 9
    },
    "steps3": [
      "① 11 根吃掉 1 根，往前倒數 1 個 ➔ 剩下 10 根。",
      "② 10 根再吃掉 1 根，再倒數 1 個 ➔ 剩下 9 根！",
      "③ 依序是 10 根和 9 根。"
    ],
    "parentTip": "練習 11→10→9 的倒數退位。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "有 9 顆蘋果排成一排，從「右邊」數起，請點選「第 6 顆」蘋果！",
    "keywordsHighlight": [
      "從右邊數起",
      "第 6 顆"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "single_ordinal",
        "direction": "right",
        "k": 6,
        "total": 9,
        "highlightOnReveal": true
      }
    ],
    "tapItems": [
      {
        "id": "1",
        "label": "左1",
        "emoji": "🍎"
      },
      {
        "id": "2",
        "label": "左2",
        "emoji": "🍎"
      },
      {
        "id": "3",
        "label": "左3",
        "emoji": "🍎"
      },
      {
        "id": "4",
        "label": "左4",
        "emoji": "🍎"
      },
      {
        "id": "5",
        "label": "左5",
        "emoji": "🍎"
      },
      {
        "id": "6",
        "label": "左6",
        "emoji": "🍎"
      },
      {
        "id": "7",
        "label": "左7",
        "emoji": "🍎"
      },
      {
        "id": "8",
        "label": "左8",
        "emoji": "🍎"
      },
      {
        "id": "9",
        "label": "左9",
        "emoji": "🍎"
      }
    ],
    "answer": "4",
    "check": {
      "kind": "count",
      "expected": 6
    },
    "steps3": [
      "① 先看題目方向：「從右邊數起」⬅️！",
      "② 從最右邊（左9）往左數 1、2、3、4、5、6。",
      "③ 停在第 6 顆的位置（也就是從左邊數第 4 個，標示「左4」）！"
    ],
    "parentTip": "「第 6 顆」只要點選那 1 顆就好，不要選 6 顆喔！",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "一排有 8 個麵包，從「左邊」數起，請把「3 個麵包」圈起來！（提示：這裡沒有寫『第』字喔！）",
    "keywordsHighlight": [
      "從左邊數起",
      "3 個麵包"
    ],
    "visuals": [
      {
        "type": "ordinal_line",
        "mode": "count_group",
        "direction": "left",
        "k": 3,
        "total": 8,
        "highlightOnReveal": true
      }
    ],
    "tapItems": [
      {
        "id": "1",
        "label": "第1個",
        "emoji": "🥖"
      },
      {
        "id": "2",
        "label": "第2個",
        "emoji": "🥖"
      },
      {
        "id": "3",
        "label": "第3個",
        "emoji": "🥖"
      },
      {
        "id": "4",
        "label": "第4個",
        "emoji": "🥖"
      },
      {
        "id": "5",
        "label": "第5個",
        "emoji": "🥖"
      },
      {
        "id": "6",
        "label": "第6個",
        "emoji": "🥖"
      },
      {
        "id": "7",
        "label": "第7個",
        "emoji": "🥖"
      },
      {
        "id": "8",
        "label": "第8個",
        "emoji": "🥖"
      }
    ],
    "answer": [
      "1",
      "2",
      "3"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 看清楚題目是「3 個麵包」，沒有寫「第」字！",
      "② 代表從左邊數過來全部要圈出 3 個麵包。",
      "③ 點選第 1、第 2、第 3 個麵包！"
    ],
    "parentTip": "緊接上一題對比「第 6 顆（1 個）」和「3 個（共 3 個）」，是區分序數與基數的黃金練習。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖數數看，圖畫裡的正方形、圓形、三角形各畫了幾個？",
    "keywordsHighlight": [
      "正方形",
      "圓形",
      "三角形"
    ],
    "image": "images/exams/111_anhe_q_house.png",
    "visuals": [],
    "options": [
      "正方形 3 個、圓形 4 個、三角形 2 個",
      "正方形 4 個、圓形 3 個、三角形 2 個",
      "正方形 2 個、圓形 4 個、三角形 2 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 數圓形：太陽 1 個 ＋ 煙囪冒出的圈圈 3 個 ＝ 4 個圓形。",
      "② 數三角形：大房子屋頂 1 個 ＋ 小房子屋頂 1 個 ＝ 2 個三角形。",
      "③ 數正方形：大屋小窗戶 1 個 ＋ 小屋牆壁 1 個 ＋ 小屋窗戶 1 個 ＝ 3 個正方形！"
    ],
    "parentTip": "大房子的門和主體是長方形（上下邊和左右邊不等長），小房子的外框和門/窗四邊等長才算正方形。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "一盒巧克力有 5 片，2 盒共有幾片巧克力？請排出加法算式。",
    "keywordsHighlight": [
      "一盒 5 片",
      "2 盒共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 5,
        "leftLabel": "第一盒",
        "rightLabel": "第二盒"
      }
    ],
    "answer": "5+5=10",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 5,
      "expected": 10
    },
    "steps3": [
      "① 2 盒就是 5 片加上 5 片。",
      "② 5 ＋ 5 ＝ 10。",
      "③ 2 盒共有 10 片巧克力！"
    ],
    "parentTip": "剛好兩隻手的 5 根手指加起來是 10。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看 6 個立體物品：其中 (2) 餅乾盒、(4) 魔術方塊、(5) 圓柱罐頭、(6) 三角柱，哪一個「有平平的面，也有彎彎的面」？",
    "keywordsHighlight": [
      "有平平的面",
      "也有彎彎的面"
    ],
    "image": "images/exams/111_anhe_q_solids.png",
    "visuals": [],
    "options": [
      "(5) 圓柱罐頭",
      "(2) 餅乾盒",
      "(4) 魔術方塊",
      "(6) 三角柱"
    ],
    "answer": 0,
    "steps3": [
      "① (1) 球和 (3) 籃球只有彎彎的面；(2)、(4)、(6) 只有平平的面。",
      "② 只有 (5) 圓柱罐頭，兩端有平平的圓面，側邊有彎彎的面。",
      "③ 所以 (5) 符合「有平平的面，也有彎彎的面」！"
    ],
    "parentTip": "實物圖中的魔術方塊是正方體、牛奶糖盒是長方體、籃球是球體。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看 3 條綁在木條上的繩子，哪一條「最長」？哪一條「最短」？",
    "keywordsHighlight": [
      "最長",
      "最短"
    ],
    "image": "images/exams/111_anhe_q_ropes.png",
    "visuals": [],
    "options": [
      "第 3 條繞圈的繩子最長，第 2 條直直的最短",
      "第 1 條斜線最長，第 2 條最短",
      "三條一樣長"
    ],
    "answer": 0,
    "steps3": [
      "① 三條繩子左右兩邊的寬度（起點到終點）一樣，但擺法不同！",
      "② 第 2 條拉得緊緊直直的，沒有繞路 ➔ 最短！",
      "③ 第 3 條繞了一圈又一圈，拉直一定超過木條寬度 ➔ 最長！"
    ],
    "parentTip": "斜斜的線比直直的線長，繞圈圈的線更是最長！",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "order_sort",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "讀出 4 個時刻並依照一天的「先後順序」排出 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "c",
        "label": "ㄇ 上午 7 點"
      },
      {
        "id": "b",
        "label": "ㄆ 下午 12 點半（短針在 12 和 1 中間）"
      },
      {
        "id": "d",
        "label": "ㄈ 下午 5 點"
      },
      {
        "id": "a",
        "label": "ㄅ 下午 7 點半（短針在 7 和 8 中間）"
      }
    ],
    "answer": [
      "c",
      "b",
      "d",
      "a"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先比上午和下午：上午 7 點（ㄇ）最早發生。",
      "② 中午過後的下午時間從 12 點開始：下午 12 點半（ㄆ）➔ 下午 5 點（ㄈ）➔ 下午 7 點半（ㄅ）。",
      "③ 順序為：ㄇ → ㄆ → ㄈ → ㄅ！"
    ],
    "parentTip": "很多小孩以為「下午 12 點半」比「下午 5 點」晚！提醒 12 點後才開始 1、2、3…5 點喔！",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "算算看，把答案相同的算式連起來！",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "6 ＋ 3"
        },
        {
          "id": "l2",
          "label": "2 ＋ 8"
        },
        {
          "id": "l3",
          "label": "9 － 4"
        },
        {
          "id": "l4",
          "label": "8 － 4"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "5 ＋ 5"
        },
        {
          "id": "r2",
          "label": "2 ＋ 7"
        },
        {
          "id": "r3",
          "label": "7 － 3"
        },
        {
          "id": "r4",
          "label": "1 ＋ 4"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r1",
      "l3": "r4",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 上排答案：6＋3＝9、2＋8＝10、9－4＝5、8－4＝4。",
      "② 下排答案：5＋5＝10、2＋7＝9、7－3＝4、1＋4＝5。",
      "③ 9配9、10配10、5配5、4配4！"
    ],
    "parentTip": "加減混合計算配對，記得先在每個框框算出得數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "看分合樹算算看：8 和 1 合起來是（甲）；7 可以分成 5 和（乙）；5 和 0 合起來是（丙）；10 可以分成 7 和（丁）。",
    "keywordsHighlight": [
      "合起來",
      "分成"
    ],
    "visuals": [],
    "options": [
      "甲＝9、乙＝2、丙＝5、丁＝3",
      "甲＝9、乙＝3、丙＝0、丁＝3",
      "甲＝7、乙＝2、丙＝5、丁＝4"
    ],
    "answer": 0,
    "check": {
      "kind": "split10",
      "a": 7,
      "b": 3
    },
    "steps3": [
      "① 8＋1＝9（甲＝9）；7－5＝2（乙＝2）。",
      "② 5＋0＝5（丙＝5）；10－7＝3（丁＝3）。",
      "③ 依序是 甲＝9、乙＝2、丙＝5、丁＝3！"
    ],
    "parentTip": "7 分成 5 和 2，10 分成 7 和 3，注意 5 和 0 合起來還是 5（原卷解答筆誤為 3，依數學正解為 2）。",
    "pdfErrataNote": "111 安和手寫參考卷四(2) 7 分成 5 和 □ 誤筆寫為 3，正確數學應為 2。",
    "answerSource": "self_verified"
  },
  {
    "id": "111_ANHE-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "媽媽買了 5 個蘋果和 7 個芭樂，蘋果比芭樂少幾個？請排出減法算式。",
    "keywordsHighlight": [
      "5 個蘋果",
      "7 個芭樂",
      "少幾個"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 5,
        "topLabel": "芭樂",
        "bottomLabel": "蘋果"
      }
    ],
    "answer": "7-5=2",
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 5,
      "expected": 2
    },
    "steps3": [
      "① 蘋果和芭樂一對一比較，要用大數減小數。",
      "② 7 － 5 ＝ 2。",
      "③ 蘋果比芭樂少 2 個！"
    ],
    "parentTip": "先畫 ○ 對齊比較，讓孩子自己指出多出來的 2 個芭樂。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "冰箱裡有 10 瓶果汁，昨天喝了 6 瓶，今天喝了 2 瓶，兩天「共喝了」幾瓶果汁？請排出算式。（小心不要用到多餘數字喔！）",
    "keywordsHighlight": [
      "昨天喝了 6 瓶",
      "今天喝了 2 瓶",
      "共喝了"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 6,
        "right": 2,
        "leftLabel": "昨天喝",
        "rightLabel": "今天喝"
      }
    ],
    "answer": "6+2=8",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 2,
      "expected": 8
    },
    "steps3": [
      "① 先看題目最後問的是「兩天共喝了幾瓶」，跟原來有 10 瓶無關！",
      "② 把昨天喝的 6 瓶和今天喝的 2 瓶加起來：6 ＋ 2 ＝ 8。",
      "③ 兩天共喝了 8 瓶果汁！"
    ],
    "parentTip": "超經典「多餘資訊陷阱」！一定要引導孩子問：「冰箱原來有 10 瓶這句話，這題需要用嗎？」",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "媽媽買了 7 顆芒果，阿姨沒有買芒果，他們一共買了幾顆芒果？請排出算式。",
    "keywordsHighlight": [
      "7 顆芒果",
      "沒有買",
      "一共"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 7,
        "right": 0,
        "leftLabel": "媽媽",
        "rightLabel": "阿姨"
      }
    ],
    "answer": "7+0=7",
    "check": {
      "kind": "add",
      "a": 7,
      "b": 0,
      "expected": 7
    },
    "steps3": [
      "① 「沒有買」代表 0 顆！",
      "② 7 ＋ 0 ＝ 7。",
      "③ 他們一共買了 7 顆芒果。"
    ],
    "parentTip": "讓孩子學會把國字「沒有」翻譯成數學數字 0。",
    "answerSource": "official_pdf"
  },
  {
    "id": "111_ANHE-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "111_anhe",
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "花園裡有 3 朵紅花、4 朵黃花、8 朵紫花，紫花和紅花相差幾朵？請排出算式。",
    "keywordsHighlight": [
      "3 朵紅花",
      "8 朵紫花",
      "相差幾朵"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 8,
        "bottomCount": 3,
        "topLabel": "紫花",
        "bottomLabel": "紅花"
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 題目只問「紫花和紅花」，4 朵黃花是多餘條件，輕輕劃掉不用管它！",
      "② 比誰多誰少（相差幾朵）用減法：8 － 3 ＝ 5。",
      "③ 紫花和紅花相差 5 朵！"
    ],
    "parentTip": "同時考驗「多餘資訊過濾」與「相差用大數減小數」，是非常棒的壓軸題！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數一數，哪一組數字比較大？「18 和 14」以及「23 和 30」，比較大的分別是哪兩個數？",
    "keywordsHighlight": [
      "比較大",
      "18 和 14",
      "23 和 30"
    ],
    "visuals": [],
    "options": [
      "18 和 30",
      "14 和 30",
      "18 和 23"
    ],
    "answer": 0,
    "steps3": [
      "① 先比 18 和 14：十位都是 1（一個十），個位 8 比 4 大，所以 18 比較大。",
      "② 再比 23 和 30：30 有 3 個十，23 只有 2 個十，所以 30 比較大。",
      "③ 答案選「18 和 30」！"
    ],
    "parentTip": "教孩子比大小先看十位數字，十位一樣再比個位數字。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看這 6 個立體形體圖，請點選出所有「容易滾動」的東西！（提示：看哪幾個有彎彎的曲面喔！）",
    "keywordsHighlight": [
      "容易滾動"
    ],
    "image": "images/exams/112_guangxing_q_roll.png",
    "visuals": [],
    "tapItems": [
      {
        "id": "1",
        "label": "① 躺著三角柱",
        "emoji": ""
      },
      {
        "id": "2",
        "label": "② 正方體",
        "emoji": ""
      },
      {
        "id": "3",
        "label": "③ 站著圓柱",
        "emoji": ""
      },
      {
        "id": "4",
        "label": "④ 站著三角柱",
        "emoji": ""
      },
      {
        "id": "5",
        "label": "⑤ 躺著圓柱",
        "emoji": ""
      },
      {
        "id": "6",
        "label": "⑥ 扁長方體",
        "emoji": ""
      }
    ],
    "answer": [
      "3",
      "5"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 有平平直直面、尖尖角角的形體（①三角柱、②正方體、④三角柱、⑥長方體）都不容易滾動。",
      "② 只要身體有一圈彎彎的面（③ 圓柱、⑤ 圓柱），放倒推一推都容易滾動！",
      "③ 所以要點選 ③ 和 ⑤！"
    ],
    "parentTip": "特別注意圖 ③ 直立的圓柱也是「容易滾動的東西」（只要倒下來就能滾）。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數一數圖片兩邊的物品：第 1 題兩盤蘋果一樣多嗎？第 2 題兩個鉛筆盒裡的鉛筆一樣多嗎？",
    "keywordsHighlight": [
      "數一數",
      "一樣多"
    ],
    "image": "images/exams/112_guangxing_q_equal.png",
    "visuals": [],
    "options": [
      "第 1 題一樣多（○），第 2 題不一樣多（✕）",
      "兩題都一樣多（○）",
      "第 1 題不一樣多（✕），第 2 題一樣多（○）"
    ],
    "answer": 0,
    "steps3": [
      "① 第 1 題數數看：左盤 7 顆蘋果、右盤也是 7 顆蘋果，一樣多（○）！",
      "② 第 2 題數數看：左盒 4 枝鉛筆、右盒 3 枝鉛筆，不一樣多（✕）！",
      "③ 所以選第 1 題 ○、第 2 題 ✕。"
    ],
    "parentTip": "請孩子左右盤一對一配對數數，不要用目測猜測。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看第 (1) 和第 (3) 小題比長短高矮：哪一把雨傘比較長？哪一位女孩比較高？",
    "keywordsHighlight": [
      "比較長",
      "比較高"
    ],
    "image": "images/exams/112_guangxing_q_compare5.png",
    "visuals": [],
    "options": [
      "上面的長傘比較長；左邊的女孩比較高",
      "下面的摺疊傘比較長；右邊的女孩比較高",
      "上面的長傘比較長；右邊的女孩比較高"
    ],
    "answer": 0,
    "steps3": [
      "① 第 (1) 題兩把雨傘放在一起比，上面展開尖頭的長傘明顯比較長。",
      "② 第 (3) 題兩位女孩都站在同一個地面上，左邊穿裙子的女孩頭頂比較高。",
      "③ 所以是「上面的長傘比較長；左邊的女孩比較高」！"
    ],
    "parentTip": "比高矮一定要先確認腳底是否站在同一條平線上。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看第 (2)、(4)、(5) 小題比高矮與厚薄：哪座積木塔比較高？哪條毛巾比較厚？",
    "keywordsHighlight": [
      "比較高",
      "比較厚"
    ],
    "image": "images/exams/112_guangxing_q_compare5.png",
    "visuals": [],
    "options": [
      "右邊積木塔比較高；右邊摺兩次的毛巾比較厚",
      "左邊積木塔比較高；左邊毛巾比較厚",
      "右邊積木塔比較高；左邊毛巾比較厚"
    ],
    "answer": 0,
    "steps3": [
      "① 看第 (2) 題：右邊積木塔疊了三層，比左邊高出許多。",
      "② 看第 (5) 題：右邊的毛巾多摺了一層，厚度比左邊厚很多。",
      "③ 順便看第 (4) 題也是左邊 3 層蛋糕比較高/厚！"
    ],
    "parentTip": "讓孩子學會看層數和厚度差異。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "依照順序填填看：15 — 16 — （甲） — 18 — （乙） — 20；還有倒數：27 — （丙） — （丁） — 24 — 23 — 22。",
    "keywordsHighlight": [
      "依照順序",
      "15",
      "27",
      "24"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          15,
          16,
          null,
          18,
          null,
          20
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "甲＝17、乙＝19；丙＝26、丁＝25",
      "甲＝17、乙＝19；丙＝25、丁＝26",
      "甲＝16、乙＝19；丙＝26、丁＝25"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 17
    },
    "steps3": [
      "① 第 1 排順數：15、16、17、18、19、20（甲＝17、乙＝19）。",
      "② 第 2 排倒數：27、26、25、24、23、22（丙＝26、丁＝25）。",
      "③ 順數與倒數都檢查一遍就萬無一失！"
    ],
    "parentTip": "倒數 27→26→25→24 是練習 20 幾倒數的重點。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "倒數接龍：（　） — 9 — 8 — （　） — （　） — 5，空格依序要填哪三個數？",
    "keywordsHighlight": [
      "9",
      "8",
      "5"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          null,
          9,
          8,
          null,
          null,
          5
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "10、7、6",
      "10、6、7",
      "7、6、10"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 10
    },
    "steps3": [
      "① 看 9 → 8 → 5，數字由大變小（倒數）。",
      "② 所以 9 前面一個比它大 1 是 10！",
      "③ 8 往後倒數：7、6、5 ➔ 依序填入 10、7、6！"
    ],
    "parentTip": "第一格在 9 的左邊，比 9 大 1，很多小朋友會不小心填成 8 喔。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "看樓層小屋圖片：穿吊帶褲男孩（第2格）從「上往下」看與從「下往上」看分別在第幾層？小丸子女孩（最底層）從上往下數第 5 層，還是頂樓男生從「下往上數」第 5 層？",
    "keywordsHighlight": [
      "從上往下數",
      "從下往上數",
      "第 5 層"
    ],
    "image": "images/exams/112_guangxing_q_floors.png",
    "visuals": [],
    "options": [
      "第3位戴帽男孩從上往下數在第 3 層；吊帶褲從下往上第 4 層；從下往上第 5 層是頂樓男孩",
      "從下往上第 5 層是最底層男孩",
      "吊帶褲從下往上數在第 2 層"
    ],
    "answer": 0,
    "steps3": [
      "① 一共 5 層樓：最頂層由上往下是第 1 層，但由下往上卻是第 5 層！",
      "② 中間戴帽男孩由上往下數：1、2、3（第 3 層）。",
      "③ 吊帶褲男孩由下往上數：1、2、3、4（第 4 層）；第 5 層就是最上面的頂樓男孩！"
    ],
    "parentTip": "先用手指沿著方向箭頭標出「上→下：1,2,3,4,5」與「下→上：1,2,3,4,5」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "沿著圖中的線從第 11 個（尖尖星）開始往後數！請問「笑臉」排在第幾個？如果雙圓圈是第 27 個，它前面一個長方形排在第幾個？",
    "keywordsHighlight": [
      "第 11 個",
      "笑臉",
      "第 27 個",
      "前一個"
    ],
    "image": "images/exams/112_guangxing_q_shape_path.png",
    "visuals": [],
    "options": [
      "笑臉第 23 個；長方形第 26 個",
      "笑臉第 22 個；長方形第 26 個",
      "笑臉第 23 個；長方形第 28 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 23
    },
    "steps3": [
      "① 沿著路線從 11 往下點數：12圓、13方、14角、15心、16膠囊、17菱、18星、19半圓、20拱、21五邊、22橢圓、23笑臉！",
      "② 27 號是雙圓圈，它「前面一個」少 1 一定是 26 號！",
      "③ 順便記住：星星是第 18 個，它前面有 17 個圖形喔！"
    ],
    "parentTip": "S 型彎曲路線一定要用筆一邊點一邊寫出號碼，才不會數到別排去。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "在剛剛的路線圖裡，星星排在第 18 個，請問排在星星「前面」一共有幾個圖形？",
    "keywordsHighlight": [
      "第 18 個",
      "前面有幾個"
    ],
    "visuals": [],
    "options": [
      "17 個",
      "18 個",
      "19 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 17
    },
    "steps3": [
      "① 星星自己排在第 18 個。",
      "② 排在它「前面」的是第 1 個到第 17 個，不包含星星自己。",
      "③ 所以前面有 17 個圖形！"
    ],
    "parentTip": "「排在第 N 個，前面有幾個？」永遠是 N － 1 個。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "時鐘連連看！把時鐘描述和正確的時刻連在一起。",
    "keywordsHighlight": [
      "連連看"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "短針指 4，長針指 12"
        },
        {
          "id": "l2",
          "label": "短針指 8，長針指 12"
        },
        {
          "id": "l3",
          "label": "短針在 12 和 1 中間，長針指 6"
        },
        {
          "id": "l4",
          "label": "短針在 2 和 3 中間，長針指 6"
        },
        {
          "id": "l5",
          "label": "短針指 12，長針指 12"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "8 點鐘"
        },
        {
          "id": "r2",
          "label": "12 點半"
        },
        {
          "id": "r3",
          "label": "12 點鐘"
        },
        {
          "id": "r4",
          "label": "2 點半"
        },
        {
          "id": "r5",
          "label": "4 點鐘"
        }
      ]
    },
    "answer": {
      "l1": "r5",
      "l2": "r1",
      "l3": "r2",
      "l4": "r4",
      "l5": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 長針指 12 是整點：4 點鐘、8 點鐘、12 點鐘。",
      "② 長針指 6 是半點：2 和 3 中間是 2 點半。",
      "③ 最常錯的是「12 和 1 中間」：還沒走到 1，所以是 12 點半！"
    ],
    "parentTip": "12 點半時短針在 12 和 1 之間，極易錯看成 1 點半，這裡可以特別提醒。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "按照事情發生的先後順序，由先到後點選排好：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "a",
        "label": "🛏️ 起床"
      },
      {
        "id": "b",
        "label": "🍳 吃早餐"
      },
      {
        "id": "c",
        "label": "🎒 出門上學"
      },
      {
        "id": "d",
        "label": "👩‍🏫 上課"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 早上太陽升起先「起床」（1），接著「吃早餐」（2）。",
      "② 背上書包「出門上學」（3），進教室「上課」（4）。"
    ],
    "parentTip": "照孩子每天早上的真實作息順序想一遍就對了。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把答案一樣的算式連起來！",
    "keywordsHighlight": [
      "答案一樣",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "1 ＋ 5"
        },
        {
          "id": "l2",
          "label": "4 ＋ 6"
        },
        {
          "id": "l3",
          "label": "9 － 0"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "7 － 1"
        },
        {
          "id": "r2",
          "label": "2 ＋ 7"
        },
        {
          "id": "r3",
          "label": "5 ＋ 5"
        }
      ]
    },
    "answer": {
      "l1": "r1",
      "l2": "r3",
      "l3": "r2"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先算出上面三題：1＋5＝6、4＋6＝10、9－0＝9。",
      "② 再算下面三題：7－1＝6、2＋7＝9、5＋5＝10。",
      "③ 答案都是 6、10、9 的各自配對！"
    ],
    "parentTip": "「9－0＝9」容易忘記，任何數減去 0 還是原來的數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "算算看「2 － 2」、「0 ＋ 4」、「7 － 0」這三題的答案分別是多少？",
    "keywordsHighlight": [
      "2－2",
      "0＋4",
      "7－0"
    ],
    "visuals": [],
    "options": [
      "0、4、7",
      "2、4、0",
      "0、0、7"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 0,
      "expected": 7
    },
    "steps3": [
      "① 2 個全部減掉 2 個 ➔ 剩下 0（2－2＝0）。",
      "② 0 加上 4 ➔ 還是 4（0＋4＝4）。",
      "③ 7 沒有減掉任何東西（減 0）➔ 還是 7（7－0＝7）！"
    ],
    "parentTip": "集中複習三種 0 的特性：同數相減等於 0、加 0 不變、減 0 不變。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "老師有 15 張色紙，分給 13 個人，一個人分 1 張，色紙夠不夠？",
    "keywordsHighlight": [
      "15 張色紙",
      "13 個人",
      "夠不夠"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 15,
        "bottomCount": 13,
        "topLabel": "色紙",
        "bottomLabel": "人"
      }
    ],
    "options": [
      "夠，還多出 2 張",
      "不夠，少了 2 張",
      "剛剛好分完"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 15
    },
    "steps3": [
      "① 1 個人分 1 張，13 個人需要 13 張色紙。",
      "② 色紙有 15 張，15 比 13 大。",
      "③ 一對一對應後還多 2 張，所以色紙夠！"
    ],
    "parentTip": "畫出 15 個 ○ 和 13 個 ○ 一對一連線，看誰多出圈圈。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "花園裡有 4 隻蝴蝶，又飛來 5 隻，現在共有幾隻蝴蝶？請排出算式。",
    "keywordsHighlight": [
      "4 隻",
      "又飛來 5 隻",
      "共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 5,
        "leftLabel": "原來",
        "rightLabel": "飛來"
      }
    ],
    "answer": "4+5=9",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 5,
      "expected": 9
    },
    "steps3": [
      "① 又飛來代表蝴蝶變多，用加法。",
      "② 4 ＋ 5 ＝ 9。",
      "③ 現在共有 9 隻蝴蝶。"
    ],
    "parentTip": "從 5 開始往上數 4 個：6、7、8、9。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "花店原來有 8 朵花，賣掉 5 朵後，還剩下幾朵花？請排出算式。",
    "keywordsHighlight": [
      "原來有 8 朵",
      "賣掉 5 朵",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 5
      }
    ],
    "answer": "8-5=3",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 5,
      "expected": 3
    },
    "steps3": [
      "① 賣掉代表花變少了，要用減法。",
      "② 8 － 5 ＝ 3。",
      "③ 還剩下 3 朵花！"
    ],
    "parentTip": "注意讀題不要漏看數字，確實是 8 減 5。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "盒子裡有 3 顆牛奶糖和 6 顆草莓糖，合起來有幾顆糖？請排出算式。",
    "keywordsHighlight": [
      "3 顆",
      "6 顆",
      "合起來"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 6,
        "leftLabel": "牛奶糖",
        "rightLabel": "草莓糖"
      }
    ],
    "answer": "3+6=9",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 6,
      "expected": 9
    },
    "steps3": [
      "① 把兩種糖果合起來，要用加法。",
      "② 3 ＋ 6 ＝ 9。",
      "③ 合起來有 9 顆糖！"
    ],
    "parentTip": "加法交換律 6＋3 與 3＋6 答案都是 9。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小明有 2 顆彈力球，小君有 7 顆彈力球，小君的彈力球比小明多幾顆？請排出算式。",
    "keywordsHighlight": [
      "2 顆",
      "7 顆",
      "比",
      "多幾顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 2,
        "topLabel": "小君",
        "bottomLabel": "小明"
      }
    ],
    "answer": "7-2=5",
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 比誰多幾顆，要用大數減小數。",
      "② 7 － 2 ＝ 5。",
      "③ 小君比小明多 5 顆！"
    ],
    "parentTip": "題目先出現 2 再出現 7，引導孩子判斷「誰比較大」再排在減法前面。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_GUANGXING-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_guangxing",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "廣興卷第一大題共有 18 條魚、15 隻蝴蝶、26 隻瓢蟲。如果把這三個數字「從小到大」排起來，哪個排法正確？",
    "keywordsHighlight": [
      "18",
      "15",
      "26",
      "從小到大"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 26,
        "caption": "26 有 2 個十和 6 個一"
      }
    ],
    "options": [
      "15 ＜ 18 ＜ 26",
      "18 ＜ 15 ＜ 26",
      "26 ＜ 18 ＜ 15"
    ],
    "answer": 0,
    "steps3": [
      "① 先比較十位數字：15 和 18 只有 1 個十，26 有 2 個十最大！",
      "② 再比 15 和 18：個位 5 比 8 小，所以 15 最小。",
      "③ 從小到大依序是：15 ＜ 18 ＜ 26！"
    ],
    "parentTip": "用「幾個十、幾個一」就能一眼排出 30 以內數的大小。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 1,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把圖中算式答案相同的兩張卡片連起來！",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "6 ＋ 3"
        },
        {
          "id": "l2",
          "label": "2 ＋ 8"
        },
        {
          "id": "l3",
          "label": "4 ＋ 4"
        },
        {
          "id": "l4",
          "label": "5 ＋ 1"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "5 ＋ 5"
        },
        {
          "id": "r2",
          "label": "2 ＋ 7"
        },
        {
          "id": "r3",
          "label": "3 ＋ 3"
        },
        {
          "id": "r4",
          "label": "2 ＋ 6"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r1",
      "l3": "r4",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 先算上面：6＋3＝9、2＋8＝10、4＋4＝8、5＋1＝6。",
      "② 再算下面：5＋5＝10、2＋7＝9、3＋3＝6、2＋6＝8。",
      "③ 把得數一樣的配成對！"
    ],
    "parentTip": "請孩子先把每個算式的答案小聲唸出來或寫在旁邊再配對。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把數量合起來剛好是「8 片餅乾」的兩盤餅乾連起來！",
    "keywordsHighlight": [
      "合起來是 8 片",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "1 片餅乾"
        },
        {
          "id": "l2",
          "label": "2 片餅乾"
        },
        {
          "id": "l3",
          "label": "4 片餅乾"
        },
        {
          "id": "l4",
          "label": "5 片餅乾"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "7 片餅乾"
        },
        {
          "id": "r2",
          "label": "4 片餅乾"
        },
        {
          "id": "r3",
          "label": "3 片餅乾"
        },
        {
          "id": "r4",
          "label": "6 片餅乾"
        }
      ]
    },
    "answer": {
      "l1": "r1",
      "l2": "r4",
      "l3": "r2",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 想一想 8 的分與合：1 和 7、2 和 6、4 和 4、5 和 3。",
      "② 驗算一下：1＋7＝8、2＋6＝8、4＋4＝8、5＋3＝8。",
      "③ 四組全部連對！"
    ],
    "parentTip": "讓孩子練習 8 的合成組合，算 8 以內加法會更快。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖辨認：上方四個圖形，從左邊到右邊依序是什麼形狀？",
    "keywordsHighlight": [
      "從左邊到右邊",
      "形狀"
    ],
    "image": "images/exams/112_shengli_q_shapes2d.png",
    "visuals": [],
    "options": [
      "正方形、圓形、三角形、長方形",
      "三角形、圓形、正方形、長方形",
      "長方形、圓形、三角形、正方形"
    ],
    "answer": 0,
    "steps3": [
      "① 第 1 個雖然斜斜的擺著，四條邊一樣長、四個角直直的，還是正方形！",
      "② 第 2 個圓圓的是圓形，第 3 個有三個尖角是三角形。",
      "③ 第 4 個兩邊長、兩邊短，是長方形！"
    ],
    "parentTip": "斜放的正方形常被誤認成菱形或長方形，提醒孩子看「四條邊一樣長、四個角方方的」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看看這個時鐘：短針指在 3 和 4 之間，長針指在 6，現在是幾點半？",
    "keywordsHighlight": [
      "3 和 4 之間",
      "長針指在 6"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 3,
        "m": 30,
        "highlightRange": [
          3,
          4
        ]
      }
    ],
    "options": [
      "3 點半",
      "4 點半",
      "6 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 3,
      "m": 30
    },
    "steps3": [
      "① 長針指在 6，是「點半」。",
      "② 短針在 3 和 4 中間，還沒走到 4。",
      "③ 所以是 3 點半！"
    ],
    "parentTip": "確認孩子記得「讀還沒有跨過去、較小的數字」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖比長短：上面彎彎曲曲的線和下面直直的線，哪一條比較長？",
    "keywordsHighlight": [
      "比長短",
      "比較長"
    ],
    "image": "images/exams/112_shengli_q_lines.png",
    "visuals": [],
    "options": [
      "上面的彎曲波浪線比較長",
      "下面的線比較長",
      "兩條拉直後一樣長"
    ],
    "answer": 0,
    "steps3": [
      "① 先看起點和終點，兩條線頭尾對齊一樣寬。",
      "② 上面的線彎來彎去繞了好多圈，如果把它拉直會變很長！",
      "③ 所以下面比較短、上面的波浪線比較長！"
    ],
    "parentTip": "可以用一條棉線跟孩子實作：彎彎放著再拉直，馬上就能懂！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖比較厚薄：《百科全書》和《童話故事》哪一本比較厚？",
    "keywordsHighlight": [
      "比較厚"
    ],
    "image": "images/exams/112_shengli_q_books.png",
    "visuals": [],
    "options": [
      "《百科全書》（左邊）比較厚",
      "《童話故事》（右邊）比較厚",
      "兩本一樣厚"
    ],
    "answer": 0,
    "steps3": [
      "① 看書本側邊白色頁數的厚度。",
      "② 左邊《百科全書》疊得厚厚的，右邊《童話故事》薄薄的。",
      "③ 所以左邊的《百科全書》比較厚！"
    ],
    "parentTip": "拿家裡一厚一薄兩本書疊在桌上，請孩子用手比劃厚薄。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "可馨下午 3 點去公園玩，2 小時之後回到家，可馨幾點回到家？",
    "keywordsHighlight": [
      "下午 3 點",
      "2 小時之後"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "options": [
      "下午 5 點",
      "下午 4 點",
      "下午 1 點"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 從下午 3 點往後經過 2 小時，時間往後走變多了。",
      "② 3 點 ➔ 過 1 小時是 4 點 ➔ 再過 1 小時是 5 點。",
      "③ 可馨下午 5 點回到家！"
    ],
    "parentTip": "遇到「幾小時之後」就順著時鐘往後跳幾大格。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照順序填填看：7 — （　） — 5 — （　） — 3 — 2，空格要填什麼數字？",
    "keywordsHighlight": [
      "按照順序",
      "7",
      "5",
      "3",
      "2"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          7,
          null,
          5,
          null,
          3,
          2
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "6 和 4",
      "8 和 6",
      "4 和 6"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 6
    },
    "steps3": [
      "① 先看數字 7 → 5 → 3 → 2，數字越來越小，每次少 1。",
      "② 7 少 1 是 6，5 少 1 是 4。",
      "③ 念念看：7、6、5、4、3、2，完全正確！"
    ],
    "parentTip": "填完一定要整串順著念一遍檢查順序。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "8 和 10 的中間是哪一個數字？",
    "keywordsHighlight": [
      "8 和 10 的中間"
    ],
    "visuals": [],
    "options": [
      "7",
      "9",
      "11"
    ],
    "answer": 1,
    "check": {
      "kind": "seq",
      "expected": 9
    },
    "steps3": [
      "① 從 8 順著往下數：8、9、10。",
      "② 卡在 8 和 10 正中間的數字就是 9！"
    ],
    "parentTip": "數數看「8、9、10」，馬上知道中間是 9。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "教室裡有 3 頂帽子，有 5 個學生要戴，1 人戴 1 頂帽子，不夠幾頂帽子？請排出算式。",
    "keywordsHighlight": [
      "3 頂帽子",
      "5 個學生",
      "不夠幾頂"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 5,
        "bottomCount": 3,
        "topLabel": "學生",
        "bottomLabel": "帽子"
      }
    ],
    "answer": "5-3=2",
    "check": {
      "kind": "cmp_diff",
      "a": 5,
      "b": 3,
      "expected": 2
    },
    "steps3": [
      "① 5 個學生需要 5 頂帽子，現在只有 3 頂，問「不夠幾頂」就是差幾個，用減法。",
      "② 把大數放前面：5 － 3 ＝ 2。",
      "③ 不夠 2 頂帽子！"
    ],
    "parentTip": "「不夠幾個」跟「少幾個」意思一樣，用大數減小數即可。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小朋友排隊，阿木排在第 11 個，阿木的前面有幾個小朋友？",
    "keywordsHighlight": [
      "排在第 11 個",
      "前面有幾個"
    ],
    "visuals": [],
    "options": [
      "10 個",
      "11 個",
      "12 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 10
    },
    "steps3": [
      "① 阿木排在第 11 個，代表前面排了第 1 個到第 10 個。",
      "② 不能把阿木自己也算進「阿木的前面」喔！",
      "③ 所以阿木的前面有 10 個小朋友！"
    ],
    "parentTip": "這是最常錯的排隊邏輯題！記得提醒孩子：「你自己不算在前面裡，要減 1」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "有 20 顆糖，吃掉 1 顆，剩下幾顆糖？",
    "keywordsHighlight": [
      "20 顆",
      "吃掉 1 顆",
      "剩下"
    ],
    "visuals": [],
    "options": [
      "19 顆",
      "18 顆",
      "21 顆"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 19
    },
    "steps3": [
      "① 吃掉 1 顆就是從 20 往前倒數 1 個數。",
      "② 想一想 20 的前一個數：18、19、20。",
      "③ 所以剩下 19 顆糖！"
    ],
    "parentTip": "跨十倒數（20→19、30→29）是 U6 必考重點，多練習 21→20→19！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "盒子裡有 29 顆巧克力，再放進 1 顆，盒子裡有幾顆巧克力？",
    "keywordsHighlight": [
      "29 顆",
      "再放進 1 顆"
    ],
    "visuals": [],
    "options": [
      "28 顆",
      "30 顆",
      "29 顆"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 30
    },
    "steps3": [
      "① 再放進 1 顆，就是從 29 接著往後數 1 個數。",
      "② 28、29、30！",
      "③ 盒子裡有 30 顆巧克力！"
    ],
    "parentTip": "練習 29 再多 1 就滿 3 個十，變成 30。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "5 隻小狗比 9 隻小貓少幾隻？請排出減法算式。",
    "keywordsHighlight": [
      "5 隻小狗",
      "9 隻小貓",
      "少幾隻"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 9,
        "bottomCount": 5,
        "topLabel": "小貓",
        "bottomLabel": "小狗"
      }
    ],
    "answer": "9-5=4",
    "check": {
      "kind": "cmp_diff",
      "a": 9,
      "b": 5,
      "expected": 4
    },
    "steps3": [
      "① 小狗和小貓一對一排好比多少，要用減法。",
      "② 大數減小數：9 － 5 ＝ 4。",
      "③ 5 隻小狗比 9 隻小貓少 4 隻！"
    ],
    "parentTip": "即使題目先唸 5 再唸 9，列算式一定要把較大的 9 寫前面。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "寫出分與合方塊的正確數字：1 和 9 合起來是（甲）；5 和 5 合起來是（乙）；10 可以分成（丙）和 3。請問甲、乙、丙分別是多少？",
    "keywordsHighlight": [
      "1 和 9",
      "5 和 5",
      "10 可以分成"
    ],
    "visuals": [],
    "options": [
      "甲＝10、乙＝10、丙＝7",
      "甲＝10、乙＝10、丙＝6",
      "甲＝8、乙＝10、丙＝7"
    ],
    "answer": 0,
    "check": {
      "kind": "split10",
      "a": 7,
      "b": 3
    },
    "steps3": [
      "① 1 ＋ 9 ＝ 10（甲是 10）。",
      "② 5 ＋ 5 ＝ 10（乙是 10）。",
      "③ 10 － 3 ＝ 7，所以 10 分成 7 和 3（丙是 7）！"
    ],
    "parentTip": "這是 10 的分合經典題型，熟悉湊十馬上秒答。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "一串香蕉有 4 根，兩串香蕉一共有幾根？請排出加法算式。",
    "keywordsHighlight": [
      "一串 4 根",
      "兩串",
      "共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 4,
        "leftLabel": "第一串",
        "rightLabel": "第二串"
      }
    ],
    "answer": "4+4=8",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 4,
      "expected": 8
    },
    "steps3": [
      "① 「兩串」就是 1 串 4 根再加上 1 串 4 根。",
      "② 4 ＋ 4 ＝ 8。",
      "③ 一共有 8 根香蕉！"
    ],
    "parentTip": "雖然還沒學乘法，一年級用「4＋4＝8」累加就能輕鬆解決！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "依照圖形的規律性：長方形、正方形、圓形、三角形、長方形、正方形、？、三角形。請問「？」會是什麼圖形？",
    "keywordsHighlight": [
      "規律性",
      "？"
    ],
    "image": "images/exams/112_shengli_q_pattern14.png",
    "visuals": [],
    "options": [
      "圓形（●）",
      "正方形（■）",
      "三角形（▶）"
    ],
    "answer": 0,
    "steps3": [
      "① 找出重複的一組：［長方形、正方形、圓形、三角形］，4 個一組！",
      "② 接著第二組排下去：長方形、正方形、［？］、三角形。",
      "③ 對照第一組第 3 個位置，所以「？」一定是圓形（●）！"
    ],
    "parentTip": "教孩子用筆把重複的 4 個圖形圈成一組一組，馬上就能看出漏哪一個。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖片，下面四個立體形體中，哪一個「有平平的面，也有彎彎的面」？",
    "keywordsHighlight": [
      "有平平的面",
      "也有彎彎的面"
    ],
    "image": "images/exams/112_shengli_q_solids15.png",
    "visuals": [],
    "options": [
      "第 2 個（圓柱）",
      "第 1 個（球）",
      "第 3 個（正方體）",
      "第 4 個（長方體）"
    ],
    "answer": 0,
    "steps3": [
      "① 第 1 個球只有彎彎的面；第 3、4 個盒子只有平平的面。",
      "② 只有第 2 個圓柱，上下圓蓋是平平的面，側面是彎彎的面。",
      "③ 選第 2 個（圓柱）！"
    ],
    "parentTip": "對比球、圓柱與長方體的面特徵，圓柱兩者都有。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請點選出所有「比 17 大，而且比 29 小」的數字！（注意：17 本身不算比 17 大喔！）",
    "keywordsHighlight": [
      "比 17 大",
      "比 29 小"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "13",
        "label": "13",
        "emoji": ""
      },
      {
        "id": "24",
        "label": "24",
        "emoji": ""
      },
      {
        "id": "17",
        "label": "17",
        "emoji": ""
      },
      {
        "id": "20",
        "label": "20",
        "emoji": ""
      },
      {
        "id": "27",
        "label": "27",
        "emoji": ""
      }
    ],
    "answer": [
      "24",
      "20",
      "27"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 「比 17 大」要從 18 開始，所以 13 和 17 都不符合！",
      "② 檢查剩下的：24、20、27 都比 17 大，而且都比 29 小。",
      "③ 正確答案要圈出 24、20、27 共三個數！"
    ],
    "parentTip": "題目裡的 17 是標準誘答選項，「比 17 大」一定要嚴格大於 17。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "看圖從左邊第 12 個開始往後數（箭頭處是第 12 個 ▲），請找出：第 20 個圖形是什麼？排在它前面第 5 個又是什麼圖形？",
    "keywordsHighlight": [
      "第 12 個",
      "第 20 個",
      "前面第 5 個"
    ],
    "image": "images/exams/112_shengli_q_seq_row.png",
    "visuals": [],
    "options": [
      "第 20 個是 ●，前面第 5 個是 ■",
      "第 20 個是 ▲，前面第 5 個是 ●",
      "第 20 個是 ■，前面第 5 個是 ▲"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 20
    },
    "steps3": [
      "① 從標示第 12 個（▲）往右一個一個接著數到第 20 個，剛好落在後面的實心圓形（●）。",
      "② 再從第 20 個往前倒數 5 個位置，會碰到正方形（■）。",
      "③ 所以第 20 個是 ●，排在它前面第 5 個是 ■！"
    ],
    "parentTip": "帶孩子用手指在螢幕上從「第 12 個」一個一個標出 13、14…20，就不容易跳號。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "看蔬菜排隊圖（從前面高麗菜算起）：① 白菜在第幾個？ ② 玉米在第幾個？ ④ 從高麗菜算到最後一棵（大頭菜/白蘿蔔）總共有幾個？",
    "keywordsHighlight": [
      "算起",
      "在第幾個",
      "共有幾個"
    ],
    "image": "images/exams/112_shengli_q_veggies.png",
    "visuals": [],
    "options": [
      "白菜第 8 個、玉米第 7 個、共有 10 個",
      "白菜第 7 個、玉米第 6 個、共有 10 個",
      "白菜第 8 個、玉米第 7 個、共有 9 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 10
    },
    "steps3": [
      "① 從左邊（前）高麗菜起數：1 高麗菜、2 苦瓜、3 青椒、4 南瓜、5 茄子、6 紅蘿蔔、7 玉米、8 白菜、9 香菇、10 最後一個。",
      "② 所以玉米在第 7 個、白菜在第 8 個。",
      "③ 全部從高麗菜算到最後一共有 10 個！"
    ],
    "parentTip": "可以讓孩子拿筆在圖上依序標上 1～10 的小數字，答題又快又準。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "阿明有 2 元，小至有 8 元。兩人一共有多少元？請排出算式。",
    "keywordsHighlight": [
      "2 元",
      "8 元",
      "共有多少元"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 2,
        "right": 8,
        "leftLabel": "阿明",
        "rightLabel": "小至"
      }
    ],
    "answer": "2+8=10",
    "check": {
      "kind": "add",
      "a": 2,
      "b": 8,
      "expected": 10
    },
    "steps3": [
      "① 把阿明的 2 元和小至的 8 元合起來，用加法。",
      "② 2 ＋ 8 ＝ 10。",
      "③ 兩人一共有 10 元！"
    ],
    "parentTip": "2 和 8 剛好湊成 10，很快就能算出。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_SHENGLI-Q23",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_shengli",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "接續上一題：原本阿明 2 元、小至 8 元。小至給阿明 5 元之後，現在誰的錢比較多？多幾元？",
    "keywordsHighlight": [
      "給阿明 5 元",
      "誰的錢比較多",
      "多幾元"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 3,
        "topLabel": "阿明",
        "bottomLabel": "小至"
      }
    ],
    "options": [
      "阿明比較多，多 4 元",
      "小至比較多，多 3 元",
      "一樣多，都是 5 元"
    ],
    "answer": 0,
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 3,
      "expected": 4
    },
    "steps3": [
      "① 小至給出 5 元後剩下：8 － 5 ＝ 3 元。",
      "② 阿明拿到 5 元後變成：2 ＋ 5 ＝ 7 元。",
      "③ 一對一比較 7 － 3 ＝ 4，所以是阿明比較多，多 4 元！"
    ],
    "parentTip": "連貫型應用題，建議在紙上分別寫出「阿明現在」和「小至現在」的新金額再比較！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "右圖中總共有 5 個鈴鐺。這個說法對不對？",
    "keywordsHighlight": [
      "總共有 5 個",
      "對不對"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 0,
        "leftLabel": "鈴鐺"
      }
    ],
    "options": [
      "對（○）",
      "不對（✕）",
      "無法判斷"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 用手指從左邊一個一個點著數：1、2、3、4、5。",
      "② 數完剛好有 5 個鈴鐺，沒有多也沒有少。",
      "③ 所以這個說法是對的（○）！"
    ],
    "parentTip": "請孩子一個一個點數後圈出最後一個數字 5。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看圖判斷：右圖中兩個小朋友站在地上的身高一樣高。這個說法對不對？（注意看腳底下！）",
    "keywordsHighlight": [
      "一樣高",
      "腳底下"
    ],
    "image": "images/exams/112_taozijiao_q_height.png",
    "visuals": [],
    "options": [
      "對（○），一樣高",
      "不對（✕），左邊的比較高",
      "不對（✕），右邊的比較高"
    ],
    "answer": 1,
    "steps3": [
      "① 先看兩個人頭頂上面，好像都有碰到黑線一樣高。",
      "② 再低頭看腳底下！右邊小朋友踩了一個箱子墊高。",
      "③ 踩箱子才跟左邊一樣高，代表左邊小朋友本來比較高，說法不對（✕）！"
    ],
    "parentTip": "比高矮一定要站在同一個平平的基準線上，這是康軒 U2 必考大陷阱！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "一個小朋友拿 1 顆蘋果，阿漢有 7 顆蘋果，夠分給 5 個小朋友嗎？",
    "keywordsHighlight": [
      "1 顆",
      "7 顆",
      "夠分給 5 個"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 5,
        "topLabel": "蘋果",
        "bottomLabel": "小朋友"
      }
    ],
    "options": [
      "夠分（○）",
      "不夠分（✕）",
      "剛剛好一樣多"
    ],
    "answer": 0,
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 5,
      "expected": 2
    },
    "steps3": [
      "① 1 個小朋友拿 1 顆，5 個小朋友只要 5 顆蘋果。",
      "② 阿漢有 7 顆蘋果，7 比 5 大。",
      "③ 分完還多 2 顆，所以一定夠分（○）！"
    ],
    "parentTip": "用一對一連連看，每位小朋友配 1 顆蘋果，多出蘋果代表夠分。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "有 8 顆糖果，可以分給阿宸 4 顆糖果和小恩 5 顆糖果。這個說法對不對？",
    "keywordsHighlight": [
      "8 顆糖果",
      "4 顆",
      "5 顆"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 5,
        "leftLabel": "阿宸",
        "rightLabel": "小恩"
      }
    ],
    "options": [
      "對（○）",
      "不對（✕）",
      "剛好分完"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 4,
      "b": 5,
      "expected": 9
    },
    "steps3": [
      "① 先算阿宸 4 顆和小恩 5 顆合起來要幾顆：4 ＋ 5 ＝ 9 顆。",
      "② 可是總共只有 8 顆糖果，8 比 9 少。",
      "③ 糖果不夠分給兩個人，所以不對（✕）！"
    ],
    "parentTip": "先讓孩子把兩人需要的顆數加起來，再跟總數 8 比比看夠不夠。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看看圖片，下列哪一個東西「有平平的面，也有彎彎的面」？",
    "keywordsHighlight": [
      "有平平的面",
      "也有彎彎的面"
    ],
    "image": "images/exams/112_taozijiao_q_shapes.png",
    "visuals": [],
    "options": [
      "① 籃球（圓球）",
      "② 鋁罐飲料（圓柱體）",
      "③ 禮物盒（正方體）"
    ],
    "answer": 1,
    "steps3": [
      "① 籃球全身都是彎彎的面，沒有平平的面。",
      "② 禮物盒 6 個面都是平平的，沒有彎彎的面。",
      "③ ② 號飲料罐上下有平平的圓面，旁邊有一圈彎彎的面，選 ②！"
    ],
    "parentTip": "可以拿家裡的飲料罐摸摸看上下蓋子（平平）和瓶身（彎彎）。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "阿崴有 9 支鉛筆，小晨有 12 支鉛筆，請問誰的鉛筆比較多？",
    "keywordsHighlight": [
      "9 支",
      "12 支",
      "比較多"
    ],
    "visuals": [],
    "options": [
      "① 阿崴",
      "② 小晨",
      "③ 一樣多"
    ],
    "answer": 1,
    "steps3": [
      "① 比比看數字大小：9 是一張不滿十的數，12 已經超過 10 了。",
      "② 12 比 9 大。",
      "③ 所以 ② 小晨的鉛筆比較多！"
    ],
    "parentTip": "先看有沒有超過 10，12 有 1 個十和 2 個一，一定比 9 大。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小芸和媽媽做了 3 個牛角麵包和 5 個章魚麵包，請問他們總共做了多少個麵包？",
    "keywordsHighlight": [
      "3 個",
      "5 個",
      "總共"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 5,
        "leftLabel": "牛角",
        "rightLabel": "章魚"
      }
    ],
    "options": [
      "① 7 個",
      "② 8 個",
      "③ 9 個"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 5,
      "expected": 8
    },
    "steps3": [
      "① 問「總共做了多少個」，要把兩種麵包合起來，用加法。",
      "② 3 ＋ 5 ＝ 8。",
      "③ 總共做了 ② 8 個麵包。"
    ],
    "parentTip": "從較大的數 5 開始往上數 3 個：6、7、8，會更快更準。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "老師有 6 包餅乾，被阿浩吃了 3 包後，還剩多少包餅乾？",
    "keywordsHighlight": [
      "6 包",
      "吃了 3 包",
      "還剩"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 6,
        "take": 3
      }
    ],
    "options": [
      "① 2 包",
      "② 3 包",
      "③ 4 包"
    ],
    "answer": 1,
    "check": {
      "kind": "sub",
      "a": 6,
      "b": 3,
      "expected": 3
    },
    "steps3": [
      "① 「被吃掉」代表東西變少了，要用減法。",
      "② 6 － 3 ＝ 3。",
      "③ 還剩下 ② 3 包餅乾。"
    ],
    "parentTip": "請孩子在心裡畫 6 個圈圈，吃掉 3 個畫掉，剩下 3 個。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "鐘面上，長針指著 12，短針指著 8，是幾點鐘？",
    "keywordsHighlight": [
      "長針指著 12",
      "短針指著 8"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 8,
        "m": 0
      }
    ],
    "options": [
      "① 4 點鐘",
      "② 8 點鐘",
      "③ 12 點鐘"
    ],
    "answer": 1,
    "check": {
      "kind": "clock",
      "h": 8,
      "m": 0
    },
    "steps3": [
      "① 長針（分針）指著 12，代表剛好整點（幾點鐘）。",
      "② 短針（時針）指著 8，代表現在是 8 點。",
      "③ 合起來就是 ② 8 點鐘！"
    ],
    "parentTip": "整點時記得口訣：「長針指 12，短針指幾就是幾點鐘」。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數一數圖片裡的小昆蟲，哪一種昆蟲的數量「最多」？",
    "keywordsHighlight": [
      "數一數",
      "最多"
    ],
    "image": "images/exams/112_taozijiao_q_bugs.png",
    "visuals": [],
    "options": [
      "瓢蟲（8 隻）",
      "蝴蝶（4 隻）",
      "蜻蜓（6 隻）",
      "蝸牛（6 隻）"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 8
    },
    "steps3": [
      "① 分別用手指點一點畫記號：瓢蟲有 8 隻、蝸牛有 6 隻、蜻蜓有 6 隻、蝴蝶有 4 隻。",
      "② 比較大小：8 ＞ 6 ＞ 4。",
      "③ 數量最多的是瓢蟲（8 隻）！"
    ],
    "parentTip": "雜亂排列的圖片最容易重複數或漏數，教孩子每數完 1 隻就用筆輕輕點一下做記號。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "依照順序從後面倒數：28 → 27 → 26 → （　） → （　） → 23，兩個空格要填什麼數字？",
    "keywordsHighlight": [
      "依照順序",
      "27",
      "26",
      "23"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          27,
          26,
          null,
          null,
          23
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "25、24",
      "24、25",
      "27、28"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 25
    },
    "steps3": [
      "① 看看數字 27 → 26 → 23，數字越變越小，是往後倒數（每次少 1）。",
      "② 26 少 1 是 25，25 再少 1 是 24，再少 1 正好接 23。",
      "③ 空格要依序填入 25、24！"
    ],
    "parentTip": "先確認數字是越來越大還是越來越小，倒數時常把 25、24 寫反成 24、25。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖數一數，盤子裡有 1 個鳳梨和幾個奇異果？合起來共有幾個水果？",
    "keywordsHighlight": [
      "1 個鳳梨",
      "幾個奇異果",
      "合起來"
    ],
    "image": "images/exams/112_taozijiao_q_fruits.png",
    "visuals": [],
    "options": [
      "3 個奇異果，共有 4 個水果",
      "4 個奇異果，共有 5 個水果",
      "3 個奇異果，共有 3 個水果"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 1,
      "b": 3,
      "expected": 4
    },
    "steps3": [
      "① 看右邊圖（左起水果列或盤子題）：盤子裡有 1 個鳳梨和 3 個奇異果。",
      "② 1 和 3 合起來：1 ＋ 3 ＝ 4。",
      "③ 所以有 3 個奇異果，合起來共有 4 個水果！"
    ],
    "parentTip": "對應原卷看圖合成題，確認孩子能寫出分合方塊 1 和 3 合起來是 4。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M1_DIR_ORD",
    "question": "看水果排隊圖（<左> 橘子、西瓜、葡萄、香蕉、蘋果、鳳梨 <右>），從「右邊」數起，西瓜是第幾個？請點選數字！",
    "keywordsHighlight": [
      "從右邊數起",
      "西瓜",
      "第幾個"
    ],
    "image": "images/exams/112_taozijiao_q_fruits.png",
    "visuals": [],
    "tapItems": [
      {
        "id": "1",
        "label": "第 1 個",
        "emoji": ""
      },
      {
        "id": "2",
        "label": "第 2 個",
        "emoji": ""
      },
      {
        "id": "3",
        "label": "第 3 個",
        "emoji": ""
      },
      {
        "id": "4",
        "label": "第 4 個",
        "emoji": ""
      },
      {
        "id": "5",
        "label": "第 5 個",
        "emoji": ""
      },
      {
        "id": "6",
        "label": "第 6 個",
        "emoji": ""
      }
    ],
    "answer": "2",
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 先看方向：題目要「從右邊」數起！",
      "② 最右邊第 1 個是橘子（看原圖右端橘子／水果列右起第1個），數到西瓜正好是第 2 個！",
      "③ 別忘了同時檢查題目「從左邊數第 5 個」就會變成香蕉喔！"
    ],
    "parentTip": "同一排圖同時問「從右邊數」和「從左邊數」，最能訓練小一先圈方向詞的好習慣。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看小桃子放學回家寫功課的時鐘：短針指在 4 和 5 的中間，長針指著 6，現在是下午幾點幾分？",
    "keywordsHighlight": [
      "4 和 5 的中間",
      "長針指著 6",
      "下午"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 4,
        "m": 30,
        "highlightRange": [
          4,
          5
        ]
      }
    ],
    "options": [
      "下午 4 點半",
      "下午 5 點半",
      "下午 6 點"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 4,
      "m": 30
    },
    "steps3": [
      "① 長針指著 6，表示是「點半」。",
      "② 短針在 4 和 5 中間，還沒走到 5，要讀較小的 4。",
      "③ 所以回家寫功課是下午 4 點半！"
    ],
    "parentTip": "問問孩子：「短針經過 4 了嗎？踩到 5 了嗎？」還沒踩到 5 就還是 4 點半。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "小桃子一天有 4 件生活作息，請照時間先後順序點選 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "a",
        "label": "🪥 上午 7 點 起床刷牙"
      },
      {
        "id": "b",
        "label": "🏫 上午 10 點半 學校上課"
      },
      {
        "id": "c",
        "label": "🍱 中午 12 點 吃午餐"
      },
      {
        "id": "d",
        "label": "✏️ 下午 4 點半 回家寫功課"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 先區分時段：上午 7 點起床刷牙是最早的（1）。",
      "② 接著上午 10 點半在學校上課（2），中午 12 點吃午餐（3）。",
      "③ 最後是下午 4 點半回家寫功課（4）。"
    ],
    "parentTip": "先讀出每個時鐘的時間和上午/中午/下午，生活作息就能一次排對。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "以下是小婕上美勞課做的火車拼畫，數數看圖中「長方形」總共有幾個？（仔細找車廂、煙囪和底座喔！）",
    "keywordsHighlight": [
      "火車拼畫",
      "長方形",
      "幾個"
    ],
    "image": "images/exams/112_taozijiao_q_train.png",
    "visuals": [],
    "options": [
      "4 個",
      "5 個",
      "6 個"
    ],
    "answer": 2,
    "check": {
      "kind": "count",
      "expected": 6
    },
    "steps3": [
      "① 一個一個畫記號找長方形：大車廂 1 個、小車頭 1 個、車底長條 1 個。",
      "② 再看煙囪直條 1 個、煙囪蓋 1 個、車頂蓋 1 個，一共 6 個長方形！",
      "③ 順便檢查：三角形 4 個、圓形 4 個、正方形 2 個（窗戶），完全符合官方解答！"
    ],
    "parentTip": "拼畫題最容易漏掉「車頂」、「底座」或「煙囪蓋」的扁長方形，一定要邊數邊劃記號。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "動物園在森林裡舉辦馬拉松比賽，看終點線圖片，誰跑第 3 名？誰是從後面數來第 2 個？",
    "keywordsHighlight": [
      "第 3 名",
      "從後面數來第 2 個"
    ],
    "image": "images/exams/112_taozijiao_q_race.png",
    "visuals": [],
    "options": [
      "第 3 名是小熊，從後面數來第 2 個是小猴",
      "第 3 名是小鹿，從後面數來第 2 個是小熊",
      "第 3 名是小熊，從後面數來第 2 個是小兔"
    ],
    "answer": 0,
    "steps3": [
      "① 離終點最近第 1 名是獅子、第 2 名是小鹿、第 3 名是黑熊！",
      "② 再從最後面（離終點最遠的兔子）往前數：最後是兔子（1）、再來是小猴（2）。",
      "③ 所以第 3 名是小熊，從後面數第 2 個是小猴！"
    ],
    "parentTip": "賽跑圖的「前面」看的是誰離終點線最近，「後面」則是離終點最遠那隻往回數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把數字合起來是「10」的兩張撲克牌連在一起！",
    "keywordsHighlight": [
      "合起來是 10",
      "連在一起"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "8"
        },
        {
          "id": "l2",
          "label": "1 (A)"
        },
        {
          "id": "l3",
          "label": "5"
        },
        {
          "id": "l4",
          "label": "3"
        },
        {
          "id": "l5",
          "label": "4"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "6"
        },
        {
          "id": "r2",
          "label": "5"
        },
        {
          "id": "r3",
          "label": "9"
        },
        {
          "id": "r4",
          "label": "7"
        },
        {
          "id": "r5",
          "label": "2"
        }
      ]
    },
    "answer": {
      "l1": "r5",
      "l2": "r3",
      "l3": "r2",
      "l4": "r4",
      "l5": "r1"
    },
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 想起 10 的好朋友口訣：1 配 9、2 配 8、3 配 7、4 配 6、5 配 5！",
      "② 檢查每一組加起來：8＋2＝10、1＋9＝10、5＋5＝10、3＋7＝10、4＋6＝10。",
      "③ 五組全部配對成功！"
    ],
    "parentTip": "熟背「湊十歌（1和9、2和8、3和7、4和6、5和5）」，後續加法就會非常快。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "一年級健康檢查，班級從 1 號開始依座號順序檢查。圖片中小傑正在門口（牌子寫 15），小傑後面有 4 位同學在排隊等，請問「最後一位小婷」是幾號？",
    "keywordsHighlight": [
      "15",
      "後面有 4 位",
      "小婷是幾號"
    ],
    "image": "images/exams/112_taozijiao_q_queue.png",
    "visuals": [],
    "options": [
      "17 號",
      "18 號",
      "19 號"
    ],
    "answer": 1,
    "check": {
      "kind": "count",
      "expected": 18
    },
    "steps3": [
      "① 小傑身上的號碼牌是 15 號。",
      "② 看圖點數小傑後面排隊的同學：16 號、17 號，接著小婷是 18 號（再後面還有一位 19 號，所以後面共 4 人）。",
      "③ 從 15 接著往後點：小婷是第 3 個在等的 ➔ 18 號！"
    ],
    "parentTip": "這題有圖片陷阱！小傑後面有 4 個人，但箭頭指的小婷不是最後一個，是倒數第二個（18號）喔！",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "下課時，小寧到合作社買了 1 個 5 元的橡皮擦和 1 枝 3 元的鉛筆，請問他要付多少元？請用積木排出算式。",
    "keywordsHighlight": [
      "5 元",
      "3 元",
      "要付多少元"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 3,
        "leftLabel": "橡皮擦",
        "rightLabel": "鉛筆"
      }
    ],
    "answer": "5+3=8",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 3,
      "expected": 8
    },
    "steps3": [
      "① 買兩樣東西總共要付多少元，要把錢合起來用加法。",
      "② 5 元加上 3 元：5 ＋ 3 ＝ 8。",
      "③ 小寧要付 8 元。"
    ],
    "parentTip": "提示：原校公布的簡答文字曾誤植「2+3=5」，依題幹「5元和3元」正解確定為 5+3=8。",
    "pdfErrataNote": "原官方解答 PDF 六、1 誤植為 2+3=5，依原卷文字「1個5元的橡皮擦和1枝3元的鉛筆」核正為 5+3=8。",
    "answerSource": "self_verified"
  },
  {
    "id": "112_TAOZIJIAO-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "阿宇早上得到了 4 個榮譽章，下午又得到了 2 個，請問他今天總共得到了幾個榮譽章？請排出算式。",
    "keywordsHighlight": [
      "早上 4 個",
      "下午又得到 2 個",
      "總共"
    ],
    "visuals": [],
    "answer": "4+2=6",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 2,
      "expected": 6
    },
    "steps3": [
      "① 早上和下午拿到的要合起來，用加法。",
      "② 4 ＋ 2 ＝ 6。",
      "③ 今天總共得到 6 個榮譽章。"
    ],
    "parentTip": "先確認題目問「總共」，再用 4 往上數 2 個。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小茜有 7 枝鉛筆，小瑜有 2 枝鉛筆，請問小茜比小瑜多幾枝鉛筆？請排出算式。",
    "keywordsHighlight": [
      "7 枝",
      "2 枝",
      "比",
      "多幾枝"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 2,
        "topLabel": "小茜",
        "bottomLabel": "小瑜"
      }
    ],
    "answer": "7-2=5",
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 比較兩個人誰多幾個，要用減法（大數減小數）。",
      "② 7 － 2 ＝ 5。",
      "③ 小茜比小瑜多 5 枝鉛筆。"
    ],
    "parentTip": "遇到「比誰多/少幾個」，都用一對一比較，算式一定是大數減小數。",
    "answerSource": "official_pdf"
  },
  {
    "id": "112_TAOZIJIAO-Q23",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "112_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "阿賦現在有 5 元，他想買 1 張 10 元的怪獸卡，請問他最少還需要多少元才能買怪獸卡？請排出算式。",
    "keywordsHighlight": [
      "現在有 5 元",
      "10 元",
      "還需要多少元"
    ],
    "visuals": [],
    "answer": "10-5=5",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 5,
      "expected": 5
    },
    "steps3": [
      "① 怪獸卡要 10 元，阿賦已經有了 5 元，想算「還缺多少」要用減法。",
      "② 全部需要的 10 元減掉已經有的 5 元：10 － 5 ＝ 5。",
      "③ 最少還需要 5 元。"
    ],
    "parentTip": "孩子常看到「還需要」以為要用加，可問他「10 和 5 合起來變 15 嗎？不對，是要補到 10 喔！」",
    "answerSource": "official_pdf"
  },
  {
    "id": "113_SHIHU-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數數看，上排有 5 隻小鳥、下排有 3 隻小鳥，圖裡一共有幾隻小鳥？",
    "keywordsHighlight": [
      "數數看",
      "幾隻小鳥"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 3,
        "leftLabel": "上排",
        "rightLabel": "下排"
      }
    ],
    "options": [
      "① 4 隻",
      "② 6 隻",
      "③ 8 隻",
      "④ 10 隻"
    ],
    "answer": 2,
    "check": {
      "kind": "add",
      "a": 5,
      "b": 3,
      "expected": 8
    },
    "steps3": [
      "① 上排有 5 隻，接著數下排：6、7、8。",
      "② 一共有 ③ 8 隻小鳥！"
    ],
    "parentTip": "養成「點一隻數一隻」或「分排數完接續數」的好習慣。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "比比看，從四個小朋友的家走到學校，哪個小朋友的家離學校「最近」？",
    "keywordsHighlight": [
      "最近"
    ],
    "image": "images/exams/113_shihu_q_schoolpath.png",
    "visuals": [],
    "options": [
      "③ 華華家",
      "① 莉莉家",
      "② 美美家",
      "④ 君君家"
    ],
    "answer": 0,
    "steps3": [
      "① 四間房子跟學校在圖上左右對齊距離。",
      "② 君君家的路彎來彎去最遠；美美家和莉莉家也走彎曲弧線。",
      "③ 只有 ③ 華華家的路筆直一條沒有繞路，所以離學校最近！"
    ],
    "parentTip": "兩點之間直直的線最短，③ 華華家是一條筆直直線所以最近！",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "小朋友排隊（右邊是站牌『前』，左邊是『後』），看圖數一數，刺蝟頭小朋友「後面」有幾個人？",
    "keywordsHighlight": [
      "前",
      "後",
      "後面有幾個人"
    ],
    "image": "images/exams/113_shihu_q_queue3.png",
    "visuals": [],
    "options": [
      "① 1 個人",
      "② 3 個人",
      "③ 2 個人",
      "④ 4 個人"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 1
    },
    "steps3": [
      "① 隊伍共有 5 個人，「前」在最右邊站牌旁，往左邊是「後面」。",
      "② 從「前」數過來第 4 個才是刺蝟頭小朋友！",
      "③ 他的「後面」（更左邊）只剩下戴棒球帽那 1 個人，所以答案是 ① 1 個人！"
    ],
    "parentTip": "一定要看清楚「前」和「後」的位置，找出刺蝟頭小朋友後，只數他後面（左邊）那個人喔！",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "媽媽做了 5 塊蛋糕，可以分成 4 塊和幾塊蛋糕？",
    "keywordsHighlight": [
      "5 塊",
      "分成 4 塊"
    ],
    "visuals": [],
    "options": [
      "④ 1 塊",
      "③ 2 塊",
      "② 3 塊",
      "① 4 塊"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 5,
      "b": 4,
      "expected": 1
    },
    "steps3": [
      "① 5 可以分成 4 和 1。",
      "② 驗算：4 ＋ 1 ＝ 5，選 ④ 1 塊！"
    ],
    "parentTip": "5 的分合基礎題。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "下面哪一個算式的結果和其他不一樣？",
    "keywordsHighlight": [
      "結果和其他不一樣"
    ],
    "visuals": [],
    "options": [
      "① 3＋5",
      "② 2＋7",
      "③ 8＋1",
      "④ 5＋4"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 5,
      "expected": 8
    },
    "steps3": [
      "① 把四題全部算出來：3＋5＝8、2＋7＝9、8＋1＝9、5＋4＝9。",
      "② 只有 ① 算出來是 8，其他三個都是 9！"
    ],
    "parentTip": "請孩子養成算出四個選項答案再圈的習慣。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "以下四種形體，哪一個東西「最容易滾動」？（① 四角錐、② 三角柱、③ 橫放的圓柱、④ 長方體木箱）",
    "keywordsHighlight": [
      "最容易滾動"
    ],
    "visuals": [],
    "options": [
      "③ 橫放的圓柱",
      "① 四角錐",
      "② 三角柱",
      "④ 長方體木箱"
    ],
    "answer": 0,
    "steps3": [
      "① ①、②、④ 全部都是平平的面和尖尖的角，推了不太會滾。",
      "② ③ 圓柱側邊有一圈彎彎的面，橫放一推就咕嚕嚕滾動起來！"
    ],
    "parentTip": "看有沒有「彎彎的曲面」就知道容不容易滾動。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看桌上的食物圖：下面哪些東西的數量「一樣多」？把它們點選出來！",
    "keywordsHighlight": [
      "數量一樣多"
    ],
    "image": "images/exams/113_shihu_q_tableitems.png",
    "visuals": [],
    "tapItems": [
      {
        "id": "apple",
        "label": "🍎 蘋果",
        "emoji": ""
      },
      {
        "id": "jar",
        "label": "🥫 果醬罐",
        "emoji": ""
      },
      {
        "id": "milk",
        "label": "🥛 牛奶",
        "emoji": ""
      },
      {
        "id": "bread",
        "label": "🥖 麵包",
        "emoji": ""
      }
    ],
    "answer": [
      "apple",
      "jar"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 先分別數出桌上每一樣有幾個：蘋果 3 顆、果醬罐 3 罐、牛奶 4 瓶、麵包 5 個。",
      "② 數量一樣多的都是 3 個：🍎 蘋果和 🥫 果醬罐！"
    ],
    "parentTip": "在圖片中先標出 3、3、4、5，再點選出相同數量的兩種物品。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "教室裡有 23 張椅子，有 25 個小朋友，每個人坐一張椅子，椅子夠不夠？",
    "keywordsHighlight": [
      "23 張椅子",
      "25 個小朋友",
      "椅子夠不夠"
    ],
    "visuals": [],
    "options": [
      "不夠（23 比 25 小）",
      "夠（25 比 23 大）",
      "剛剛好"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 23
    },
    "steps3": [
      "① 25 個小朋友需要 25 張椅子。",
      "② 只有 23 張椅子，23 ＜ 25，還有 2 個人沒椅子坐 ➔ 不夠！"
    ],
    "parentTip": "比個位數 3 和 5 就知道 23 張不夠 25 個人坐。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "鐘面上，哪一根指針走得比較「快」？（長針還是短針？）",
    "keywordsHighlight": [
      "走得比較快"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 3,
        "m": 0
      }
    ],
    "options": [
      "長針（分針）走得比較快",
      "短針（時針）走得比較快",
      "兩根針走得一樣快"
    ],
    "answer": 0,
    "steps3": [
      "① 短針走一大格（例如從 3 到 4），長針已經繞完整整一大圈（從 12 回到 12）了！",
      "② 所以長針走得比較快！"
    ],
    "parentTip": "轉真實時鐘觀察：長針跑完一圈，短針才慢慢走一格。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "多畫少補題：(1) 原本畫了 3 排×9 個＝27 個 ○，要變成「21 個 ○」要怎麼改？ (2) 原本畫了 19 個 △，要變成「26 個 △」要怎麼改？",
    "keywordsHighlight": [
      "21 個 ○",
      "26 個 △"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 21,
        "caption": "目標 21 個 ○：2 個十和 1 個一"
      },
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 26,
        "caption": "目標 26 個 △：2 個十和 6 個一"
      }
    ],
    "options": [
      "27 個 ○ 要畫掉 6 個；19 個 △ 要補畫 7 個",
      "27 個 ○ 要畫掉 5 個；19 個 △ 要補畫 6 個",
      "27 個 ○ 要補畫 6 個；19 個 △ 要畫掉 7 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 26
    },
    "steps3": [
      "① 27 比目標 21 多，倒數 27→26,25,24,23,22,21，要畫掉 6 個！",
      "② 19 比目標 26 少，接著數 20,21,22,23,24,25,26，要補畫 7 個！"
    ],
    "parentTip": "多出來的用 X 畫掉、不足的用畫圖補上去。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看四、1 的兩個時鐘：(1) 短針在 11 和 12 中間、長針指 6；(2) 短針指 12、長針指 12。分別是幾點？",
    "keywordsHighlight": [
      "點半",
      "點鐘"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 11,
        "m": 30,
        "highlightRange": [
          11,
          12
        ]
      },
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 12,
        "m": 0
      }
    ],
    "options": [
      "(1) 11 點半；(2) 12 點鐘",
      "(1) 12 點半；(2) 12 點鐘",
      "(1) 11 點半；(2) 6 點鐘"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 11,
      "m": 30
    },
    "steps3": [
      "① 第一個鐘長針指 6、短針在 11 和 12 中間 ➔ 11 點半。",
      "② 第二個鐘兩根針重疊一起指著 12 ➔ 12 點鐘！"
    ],
    "parentTip": "11 點半與 12 點鐘相鄰對比，強化長針在 6 vs 12 的認識。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照順序填填看：（ 8 ）→（ 甲 ）→（ 10 ）→（ 乙 ）→（ 12 ）→（ 丙），空格分別是什麼？",
    "keywordsHighlight": [
      "8",
      "10",
      "12"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          8,
          null,
          10,
          null,
          12,
          null
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "甲＝9、乙＝11、丙＝13",
      "甲＝7、乙＝11、丙＝13",
      "甲＝9、乙＝11、丙＝14"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 13
    },
    "steps3": [
      "① 從 8 開始每次多 1 順數：8、9、10、11、12、13！",
      "② 所以甲＝9、乙＝11、丙＝13。"
    ],
    "parentTip": "別以為只有雙數！注意隔一格填剛好是單數 9、11、13。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "四、5 合起來是多少？左邊盒子是空的（0 顆），右邊盒子有 6 顆（2 排×3 顆），合起來共有幾顆？請排出算式。",
    "keywordsHighlight": [
      "合起來是多少"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 0,
        "right": 6,
        "leftLabel": "左盒",
        "rightLabel": "右盒"
      }
    ],
    "answer": "0+6=6",
    "check": {
      "kind": "add",
      "a": 0,
      "b": 6,
      "expected": 6
    },
    "steps3": [
      "① 左邊盒子空空的沒有東西是 0 顆，右邊盒子有 6 顆。",
      "② 0 ＋ 6 ＝ 6（或 6 ＋ 0 ＝ 6），合起來有 6 顆！"
    ],
    "parentTip": "看到空白格子要記得用數字 0 表示。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "三個桶子上寫著「18、8、28」，最大的數和最小的數分別是哪兩個？",
    "keywordsHighlight": [
      "最大的數",
      "最小的數",
      "18",
      "8",
      "28"
    ],
    "visuals": [],
    "options": [
      "最大 28，最小 8",
      "最大 18，最小 8",
      "最大 28，最小 18"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 28
    },
    "steps3": [
      "① 28 有 2 個十，18 有 1 個十，8 不到 10。",
      "② 所以 28 最大，8 最小！"
    ],
    "parentTip": "三個都有 8 的數字比大小，靠十位就能一次分勝負。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "10 個小朋友到山洞裡探險：(1) 山洞外面有 6 個小朋友，山洞裡有幾個？ (2) 如果山洞裡有 8 個小朋友，山洞外面有幾個？",
    "keywordsHighlight": [
      "10 個小朋友",
      "山洞外面",
      "山洞裡"
    ],
    "visuals": [],
    "options": [
      "(1) 山洞裡有 4 個；(2) 山洞外面有 2 個",
      "(1) 山洞裡有 5 個；(2) 山洞外面有 2 個",
      "(1) 山洞裡有 4 個；(2) 山洞外面有 3 個"
    ],
    "answer": 0,
    "check": {
      "kind": "split10",
      "a": 6,
      "b": 4
    },
    "steps3": [
      "① 全部共有 10 個小朋友，這是 10 的分與合！",
      "② 10 － 6 ＝ 4（山洞裡 4 個）；10 － 8 ＝ 2（山洞外 2 個）！"
    ],
    "parentTip": "山洞遮住的題型考「知道總數 10 和看到的一部分，算被遮住的另一部分」。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "看這個半點時鐘，短針指在（　）和（　）的中間，長針指著（　），是幾點半？",
    "keywordsHighlight": [
      "短針指在",
      "長針指著",
      "幾點半"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 1,
        "m": 30,
        "highlightRange": [
          1,
          2
        ]
      }
    ],
    "options": [
      "短針在 1 和 2 中間，長針指著 6，是 1 點半",
      "短針在 12 和 1 中間，長針指著 6，是 12 點半",
      "短針在 1 和 2 中間，長針指著 6，是 2 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 1,
      "m": 30
    },
    "steps3": [
      "① 短針（紅針）在 1 和 2 的中間。",
      "② 長針（藍針）指著 6，所以是 1 點半！"
    ],
    "parentTip": "對照原卷 p3 第 8 題時鐘圖即為 1 點半。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "全校定期健康檢查，一年 5 班從 1 號開始依座號順序檢查。小傑拿 15 號牌子站在門口：(1) 小傑前面有幾個人已經進去保健室？ (2) 看圖往後數，小婷是幾號？",
    "keywordsHighlight": [
      "15 號",
      "前面有幾個人",
      "小婷是幾號"
    ],
    "image": "images/exams/113_shihu_q_health_queue.png",
    "visuals": [],
    "options": [
      "前面有 14 個人已經進去；小婷是 18 號",
      "前面有 15 個人已經進去；小婷是 18 號",
      "前面有 14 個人已經進去；小婷是 19 號"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 18
    },
    "steps3": [
      "① 小傑是 15 號，從 1 號到 14 號都已經進去保健室了，所以前面有 14 人！",
      "② 從小傑 15 號往後一個一個數：16 號、17 號、18 號（小婷），後面還有一位 19 號。",
      "③ 小婷是 18 號！"
    ],
    "parentTip": "注意看小婷後面還有 1 位同學，不要把小婷當成最後一個喔。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "按照做菜吃飯發生的先後順序，點選 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "buy",
        "label": "🥬 買菜"
      },
      {
        "id": "wash",
        "label": "💧 洗菜"
      },
      {
        "id": "cook",
        "label": "🍳 炒菜"
      },
      {
        "id": "eat",
        "label": "🍚 吃飯"
      }
    ],
    "answer": [
      "buy",
      "wash",
      "cook",
      "eat"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 要先去市場「買菜」（1），把菜洗乾淨（2）。",
      "② 接著開火「炒菜」（3），煮熟才能端上桌「吃飯」（4）！"
    ],
    "parentTip": "與生活經驗連結，排順序超簡單。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "樹上有 8 隻小鳥，飛走了 3 隻小鳥，樹上剩下幾隻小鳥？請排出算式。",
    "keywordsHighlight": [
      "8 隻",
      "飛走了 3 隻",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 3
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 飛走了用減法：8 － 3 ＝ 5。",
      "② 樹上剩下 5 隻小鳥。"
    ],
    "parentTip": "基礎減法應用題。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小猴子早上吃 4 根香蕉，下午吃 6 根，小猴子今天共吃了幾根香蕉？請排出算式。",
    "keywordsHighlight": [
      "早上 4 根",
      "下午 6 根",
      "共吃了"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 6,
        "leftLabel": "早上",
        "rightLabel": "下午"
      }
    ],
    "answer": "4+6=10",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 6,
      "expected": 10
    },
    "steps3": [
      "① 早上和下午吃的合起來，用加法。",
      "② 4 ＋ 6 ＝ 10，今天共吃了 10 根香蕉！"
    ],
    "parentTip": "4 和 6 湊起來剛剛好等於 10。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "車上有 10 個男生和 9 個女生，男生比女生多幾個人？請排出算式。",
    "keywordsHighlight": [
      "10 個男生",
      "9 個女生",
      "多幾個人"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 10,
        "bottomCount": 9,
        "topLabel": "男生",
        "bottomLabel": "女生"
      }
    ],
    "answer": "10-9=1",
    "check": {
      "kind": "cmp_diff",
      "a": 10,
      "b": 9,
      "expected": 1
    },
    "steps3": [
      "① 比多幾個人用減法：10 － 9 ＝ 1。",
      "② 男生比女生多 1 個人！"
    ],
    "parentTip": "一對一比較，10 比 9 多 1。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_SHIHU-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_shihu",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數一數右邊這個機器人，正方形、長方形、三角形、圓形各有多少個？「正方形和圓形」合起來共有幾個？",
    "keywordsHighlight": [
      "正方形",
      "圓形",
      "合起來共有幾個"
    ],
    "image": "images/exams/113_shihu_q_robot.png",
    "visuals": [],
    "options": [
      "正方形 3 個、圓形 3 個（合起來 3＋3＝6 個）；長方形 5 個、三角形 8 個",
      "正方形 4 個、圓形 3 個（合起來 4＋3＝7 個）；長方形 4 個、三角形 8 個",
      "正方形 3 個、圓形 2 個（合起來 3＋2＝5 個）；長方形 5 個、三角形 7 個"
    ],
    "answer": 0,
    "check": {
      "kind": "add",
      "a": 3,
      "b": 3,
      "expected": 6
    },
    "steps3": [
      "① 正方形 3 個：脖子 1 個＋左手掌 1 個＋右手掌 1 個。",
      "② 圓形 3 個：圓圓的頭 1 個＋兩隻腳踝圓圈 2 個。",
      "③ 長方形 5 個（身體+兩臂+兩腿）、三角形 8 個（大帽子+兩眼+鼻+嘴+右肩小三角+兩腳底），所以正方形＋圓形＝ 3 ＋ 3 ＝ 6 個！"
    ],
    "parentTip": "數機器人臉裡面的眼睛、鼻子、嘴巴共 4 個小三角形加上帽與兩腳別漏掉喔；合起來算式 3＋3＝6。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照數的順序填填看：\n(1) 13 —（甲）— 15 —（乙）— 17 —（丙）—（丁）—（戊）— 21 — 22；\n(2) （己）— 28 — 27 — 26 —（庚）—（辛）— 23 — 22 — 21。請問己、庚、辛分別是多少？",
    "keywordsHighlight": [
      "13",
      "15",
      "28",
      "27",
      "26"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          null,
          28,
          27,
          26,
          null,
          null,
          23
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "己＝29、庚＝25、辛＝24",
      "己＝30、庚＝25、辛＝24",
      "己＝29、庚＝24、辛＝25"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 29
    },
    "steps3": [
      "① 第 (2) 題是倒數：28 → 27 → 26 → 25 → 24 → 23 → 22 → 21。",
      "② 所以 28 前面比它大 1 是 29（己＝29），26 後面是 25、24（庚＝25、辛＝24）！",
      "③ 另外第 (1) 題順數是：14、16、18、19、20。"
    ],
    "parentTip": "第一格在 28 前面，必須倒推回去加 1 變成 29。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看題目數蘋果：左邊有 4 顆蘋果，右邊有 2 顆蘋果，一共有幾顆蘋果？請排出算式。",
    "keywordsHighlight": [
      "4 顆",
      "2 顆",
      "一共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 2,
        "leftLabel": "左邊",
        "rightLabel": "右邊"
      }
    ],
    "answer": "4+2=6",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 2,
      "expected": 6
    },
    "steps3": [
      "① 問一共有幾顆，把左邊和右邊合起來用加法。",
      "② 4 ＋ 2 ＝ 6，一共有 6 顆蘋果。"
    ],
    "parentTip": "基礎看圖加法練習。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "碗裡面有 8 顆湯圓，吃掉 3 顆，還剩下幾顆湯圓？請排出算式。",
    "keywordsHighlight": [
      "有 8 顆",
      "吃掉 3 顆",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 3
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 原有 8 顆，吃掉 3 顆圈起來拿走，用減法。",
      "② 8 － 3 ＝ 5，剩下 5 顆湯圓！"
    ],
    "parentTip": "從總數減去吃掉的數量。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "兩片樹葉上共有幾隻螞蟻？左邊樹葉上沒有螞蟻（0 隻），右邊樹葉上有 6 隻螞蟻，合起來有幾隻螞蟻？請排出算式。",
    "keywordsHighlight": [
      "0 隻",
      "6 隻",
      "合起來"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 0,
        "right": 6,
        "leftLabel": "左樹葉",
        "rightLabel": "右樹葉"
      }
    ],
    "answer": "0+6=6",
    "check": {
      "kind": "add",
      "a": 0,
      "b": 6,
      "expected": 6
    },
    "steps3": [
      "① 左邊樹葉一隻螞蟻都沒有，是 0 隻！",
      "② 0 ＋ 6 ＝ 6，合起來有 6 隻螞蟻。"
    ],
    "parentTip": "用樹葉上空空如也的圖示讓孩子深刻認識「0＋6＝6」。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "原來有 9 顆蘋果，吃了 4 顆（剩下蘋果核），剩下幾顆完整的蘋果？請排出算式。",
    "keywordsHighlight": [
      "原來有 9 顆",
      "吃了 4 顆",
      "剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 9,
        "take": 4
      }
    ],
    "answer": "9-4=5",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 4,
      "expected": 5
    },
    "steps3": [
      "① 原來 9 顆減掉吃掉變果核的 4 顆。",
      "② 9 － 4 ＝ 5，剩下 5 顆蘋果。"
    ],
    "parentTip": "確定孩子能算出 9－4＝5。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "把答案一樣的算式連起來！",
    "keywordsHighlight": [
      "答案一樣",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "6 ＋ 4"
        },
        {
          "id": "l2",
          "label": "6 － 4"
        },
        {
          "id": "l3",
          "label": "8 － 1"
        },
        {
          "id": "l4",
          "label": "4 ＋ 0"
        },
        {
          "id": "l5",
          "label": "5 － 0"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "2 ＋ 8"
        },
        {
          "id": "r2",
          "label": "4 ＋ 3"
        },
        {
          "id": "r3",
          "label": "7 － 5"
        },
        {
          "id": "r4",
          "label": "1 ＋ 4"
        },
        {
          "id": "r5",
          "label": "10 － 6"
        }
      ]
    },
    "answer": {
      "l1": "r1",
      "l2": "r3",
      "l3": "r2",
      "l4": "r5",
      "l5": "r4"
    },
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 左排：6＋4＝10、6－4＝2、8－1＝7、4＋0＝4、5－0＝5。",
      "② 右排：2＋8＝10、4＋3＝7、7－5＝2、1＋4＝5、10－6＝4。",
      "③ 把 10、2、7、4、5 各自配對連起來！"
    ],
    "parentTip": "共有 5 組加減混合配對，建議先算出每張卡片的數再連線。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "排隊拿氣球！右右排在「第 18 位」：(1) 右右前面有幾個人已經拿完氣球？ (2) 往後看，頭下寫著「千千」的小朋友排在第幾位？",
    "keywordsHighlight": [
      "第 18 位",
      "前面有幾個人",
      "千千"
    ],
    "image": "images/exams/113_yongan_q_balloon_queue.png",
    "visuals": [],
    "options": [
      "右右前面有 17 個人；千千是第 22 位",
      "右右前面有 18 個人；千千是第 22 位",
      "右右前面有 17 個人；千千是第 21 位"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 22
    },
    "steps3": [
      "① 右右是第 18 位，所以排在他前面已經拿完的人是第 1～17 位，共有 17 個人！",
      "② 從右右（18 位）一個一個往後數：19(馬尾)、20(短髮)、21(圓頭)、22(千千)！",
      "③ 所以右右前面有 17 人，千千是第 22 位！"
    ],
    "parentTip": "同時考了「前面有幾人（減1）」和「看圖接續點數（18→19→20→21→22）」。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "現在是 6 點半，短針會指向哪兩個數字的中間？",
    "keywordsHighlight": [
      "6 點半",
      "短針",
      "中間"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 6,
        "m": 30,
        "highlightRange": [
          6,
          7
        ]
      }
    ],
    "options": [
      "6 和 7 中間",
      "5 和 6 中間",
      "7 和 8 中間"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 6,
      "m": 30
    },
    "steps3": [
      "① 6 點半是剛過 6 點、還沒走到 7 點。",
      "② 所以短針指向 6 和 7 的中間！"
    ],
    "parentTip": "逆向問法：給時間問短針夾在哪兩個數字之間，6 點半一定是 6 和 7 中間。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "數一數圖片裡的花朵：上方小花有幾朵？下方太陽花有幾朵？誰比較少？",
    "keywordsHighlight": [
      "數一數",
      "多少"
    ],
    "image": "images/exams/113_yongan_q_flowers.png",
    "visuals": [],
    "options": [
      "上方花 21 朵、下方太陽花 23 朵，上方花比較少",
      "上方花 20 朵、下方太陽花 23 朵，上方花比較少",
      "上方花 21 朵、下方太陽花 22 朵，上方花比較少"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 23
    },
    "steps3": [
      "① 數上方花朵一排一排點：4＋4＋4＋4＋5 ＝ 21 朵！",
      "② 數下方太陽花一排一排點：9＋7＋7 ＝ 23 朵！",
      "③ 21 ＜ 23，所以上方小花比較少！"
    ],
    "parentTip": "提醒孩子每一排花數目不完全一樣，要確實每一行數完再接著數。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "老師買的水果「比 24 個多」。看圖片算一算，老師買的是左邊（ㄅ）還是右邊（ㄆ）？（提示：一滿盒有 10 個）",
    "keywordsHighlight": [
      "比 24 個多",
      "哪一份"
    ],
    "image": "images/exams/113_yongan_q_fruitbox.png",
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 25,
        "caption": "2 滿盒 20 個再加上 5 個＝25 個"
      }
    ],
    "options": [
      "左邊 ㄅ（共有 25 個）",
      "右邊 ㄆ（共有 18 個）",
      "兩份都比 24 個多"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 25
    },
    "steps3": [
      "① 一整盒裝滿是 10 個（2 排×5 個）。",
      "② 左邊 ㄅ：有 2 整盒（20）＋ 零散 5 個 ＝ 25 個，比 24 多！",
      "③ 右邊 ㄆ：1 整盒（10）＋ 零散 8 個 ＝ 18 個，比 24 少。所以老師買的是左邊 ㄅ！"
    ],
    "parentTip": "利用「一盒 10 個」十進位概念直接點算 10、20、25。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "認一認三個時鐘的時間：(1) 短針在 12 和 1 中間、長針在 6；(2) 短針指 6、長針指 12；(3) 短針在 7 和 8 中間、長針在 6。依序是幾點？",
    "keywordsHighlight": [
      "12 和 1 中間",
      "短針指 6",
      "7 和 8 中間"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 12,
        "m": 30,
        "highlightRange": [
          12,
          1
        ]
      },
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 6,
        "m": 0
      },
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 7,
        "m": 30,
        "highlightRange": [
          7,
          8
        ]
      }
    ],
    "options": [
      "12 點半、6 點、7 點半",
      "1 點半、6 點、7 點半",
      "12 點半、6 點、6 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 12,
      "m": 30
    },
    "steps3": [
      "① 第 1 個：短針在 12 和 1 中間、長針指 6 ➔ 12 點半！",
      "② 第 2 個：短針指 6、長針指 12 ➔ 6 點鐘！",
      "③ 第 3 個：短針在 7 和 8 中間、長針指 6 ➔ 7 點半！"
    ],
    "parentTip": "同時辨別 12 點半與 1 點半，以及 6 點整。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "上午 7 點到 9 點，小海在學校上美勞課。按照時間先後排出這三個鐘面的順序 1 → 2 → 3：",
    "keywordsHighlight": [
      "上午 7 點到 9 點",
      "先後"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "c7",
        "label": "🕖 上午 7 點鐘（開始上美勞課）"
      },
      {
        "id": "c8h",
        "label": "🕣 上午 8 點半（正在做作品）"
      },
      {
        "id": "c9",
        "label": "🕘 上午 9 點鐘（美勞課下課了）"
      }
    ],
    "answer": [
      "c7",
      "c8h",
      "c9"
    ],
    "check": {
      "kind": "seq",
      "expected": 3
    },
    "steps3": [
      "① 上午 7 點是剛開始（1），經過一小時半來到 8 點半（2）。",
      "② 最後是 9 點鐘（3）！"
    ],
    "parentTip": "對應原卷五、時鐘圖（左7點半? 8點半? 其實看原卷左起是 8點半、7點、9點鐘，順序即 7點→8點半→9點）。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看小紅過生日的圖片！依照事情發生的先後順序，排出 1 → 2 → 3：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "image": "images/exams/113_yongan_q_birthday.png",
    "visuals": [],
    "orderItems": [
      {
        "id": "buy",
        "label": "🛍️ 買蛋糕"
      },
      {
        "id": "blow",
        "label": "🕯️ 吹蠟燭"
      },
      {
        "id": "eat",
        "label": "🍰 吃蛋糕"
      }
    ],
    "answer": [
      "buy",
      "blow",
      "eat"
    ],
    "check": {
      "kind": "seq",
      "expected": 3
    },
    "steps3": [
      "① 過生日要先去蛋糕店「買蛋糕」（1）。",
      "② 買回家點蠟燭許願、接著「吹蠟燭」（2），最後切開大家一起「吃蛋糕」（3）！"
    ],
    "parentTip": "注意圖片順序故意把「吃蛋糕」擺在中間，「吹蠟燭」擺在右邊，要仔細看圖文！",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小美原有 9 顆糖果，分給姐姐 7 顆，小美還有幾顆糖果？請排出算式。",
    "keywordsHighlight": [
      "原有 9 顆",
      "分給 7 顆",
      "還有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 9,
        "take": 7
      }
    ],
    "answer": "9-7=2",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 7,
      "expected": 2
    },
    "steps3": [
      "① 分給別人變少了，用減法。",
      "② 9 － 7 ＝ 2，小美還有 2 顆糖果。"
    ],
    "parentTip": "基本減法應用題。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "大山有 6 張貼紙，同學又送給他 3 張貼紙，大山現在有幾張貼紙？請排出算式。",
    "keywordsHighlight": [
      "6 張",
      "又送給他 3 張",
      "現在有"
    ],
    "visuals": [],
    "answer": "6+3=9",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 3,
      "expected": 9
    },
    "steps3": [
      "① 同學又送他 3 張，變多了用加法。",
      "② 6 ＋ 3 ＝ 9，大山現在有 9 張貼紙。"
    ],
    "parentTip": "從 6 接著數 3 個：7、8、9。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "火車上有 10 位乘客，到達路竹站，10 位乘客都下車，火車上還有幾位乘客？請排出算式。",
    "keywordsHighlight": [
      "10 位",
      "10 位乘客都下車",
      "還有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 10,
        "take": 10
      }
    ],
    "answer": "10-10=0",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 10,
      "expected": 0
    },
    "steps3": [
      "① 10 位乘客全部都下車了，也就是減掉 10。",
      "② 10 － 10 ＝ 0，火車上還有 0 位乘客！"
    ],
    "parentTip": "任何數減掉自己都是 0，很棒的 0 減法實戰題。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "一盒月餅裡有 4 個，買兩盒共有幾個月餅？請排出加法算式。",
    "keywordsHighlight": [
      "一盒 4 個",
      "買兩盒共有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 4,
        "right": 4,
        "leftLabel": "第一盒",
        "rightLabel": "第二盒"
      }
    ],
    "answer": "4+4=8",
    "check": {
      "kind": "add",
      "a": 4,
      "b": 4,
      "expected": 8
    },
    "steps3": [
      "① 「買兩盒」就是 1 盒 4 個再加上第 2 盒 4 個。",
      "② 4 ＋ 4 ＝ 8，共有 8 個月餅！"
    ],
    "parentTip": "用「畫圖畫出兩盒各 4 個」就不會誤寫成 4＋2。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "老師有 9 包色紙，發給 6 位小朋友，每一位 1 包，老師還有幾包色紙？請排出算式。",
    "keywordsHighlight": [
      "9 包",
      "發給 6 位",
      "還有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 9,
        "take": 6
      }
    ],
    "answer": "9-6=3",
    "check": {
      "kind": "sub",
      "a": 9,
      "b": 6,
      "expected": 3
    },
    "steps3": [
      "① 6 位小朋友每人拿 1 包，共發出去 6 包。",
      "② 9 － 6 ＝ 3，老師還有 3 包色紙！"
    ],
    "parentTip": "將人數 6 轉化為發出去 6 包來計算。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "千千射氣球，第一次沒有射破，第二次射破了 6 顆，兩次共射破了幾顆？請排出算式。",
    "keywordsHighlight": [
      "第一次沒有射破",
      "第二次 6 顆",
      "共射破"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 0,
        "right": 6,
        "leftLabel": "第一次",
        "rightLabel": "第二次"
      }
    ],
    "answer": "0+6=6",
    "check": {
      "kind": "add",
      "a": 0,
      "b": 6,
      "expected": 6
    },
    "steps3": [
      "① 「第一次沒有射破」代表 0 顆！",
      "② 0 ＋ 6 ＝ 6（或 6 ＋ 0 ＝ 6），兩次共射破 6 顆！"
    ],
    "parentTip": "文字「沒有」＝ 數字 0。",
    "answerSource": "self_verified"
  },
  {
    "id": "113_YONGAN-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "113_yongan",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "接續「13－( )－15－( )－17－( )－( )－( )－21－22」，如果從 15 開始 2 個一數往後跳，會跳到哪些數？",
    "keywordsHighlight": [
      "15",
      "2 個一數"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          15,
          17,
          19,
          21
        ],
        "step": 2,
        "showStepLabel": true
      }
    ],
    "options": [
      "17、19、21",
      "16、18、20",
      "17、18、19"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 21
    },
    "steps3": [
      "① 每次多 2，從 15 往後跳 2 格是 17。",
      "② 再跳 2 格是 19、再跳 2 格是 21！"
    ],
    "parentTip": "延伸 2 個一數單數跳跳看（15→17→19→21）。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "「教室裡有 3 個女生和 8 個男生，女生比男生少幾個人？」寫成算式，哪一個是正確的？",
    "keywordsHighlight": [
      "3 個女生",
      "8 個男生",
      "少幾個人"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 8,
        "bottomCount": 3,
        "topLabel": "男生",
        "bottomLabel": "女生"
      }
    ],
    "options": [
      "① 3＋8＝（　）",
      "② 3－8＝（　）",
      "③ 8－3＝（　）"
    ],
    "answer": 2,
    "check": {
      "kind": "cmp_diff",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 比較女生比男生少幾個，要把男生和女生一對一比對，用減法。",
      "② 減法算式一定要大數放前面：8 － 3（不能寫成小數減大數 3－8）！",
      "③ 所以選 ③ 8－3＝（　）！"
    ],
    "parentTip": "② 3－8 是標準反減大陷阱，先抓出較大的 8 放前面！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "紙卡上寫了一個數字，這個數字「比 18 大，比 21 小，不是 19」，請問紙卡上的數字是什麼？",
    "keywordsHighlight": [
      "比 18 大",
      "比 21 小",
      "不是 19"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          18,
          19,
          20,
          21
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "① 20",
      "② 17",
      "③ 19"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 20
    },
    "steps3": [
      "① 先列出比 18 大又比 21 小的數字：只有 19 和 20！",
      "② 題目說「不是 19」，所以把 19 劃掉。",
      "③ 答案只剩下 ① 20！（17 比 18 還小，不合條件）"
    ],
    "parentTip": "註：原卷 PDF 隱藏層曾殘留誤植答案標記 ②，經數學邏輯確認唯一正解為 ① 20。",
    "pdfErrataNote": "114 明義選擇第 2 題 PDF 隱藏層誤植標記 ②(17)，17 不大於 18，數學唯一正解為 ①(20)。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "下面哪個算式的答案和其他的「不一樣」？",
    "keywordsHighlight": [
      "不一樣"
    ],
    "visuals": [],
    "options": [
      "① 5＋3",
      "② 6＋4",
      "③ 10－2"
    ],
    "answer": 1,
    "check": {
      "kind": "add",
      "a": 6,
      "b": 4,
      "expected": 10
    },
    "steps3": [
      "① 先把三個算式的答案算出來：5＋3＝8、6＋4＝10、10－2＝8。",
      "② ① 和 ③ 算出來都是 8。",
      "③ 只有 ② 6＋4＝10 跟大家不一樣，選 ②！"
    ],
    "parentTip": "註：原卷 PDF 隱藏層曾殘留誤植標記 ①，經精算 ①=8、③=8、②=10，唯一正解為 ② 6＋4。",
    "pdfErrataNote": "114 明義選擇第 3 題 PDF 隱藏層誤植標記 ①(5+3)，經演算 5+3=8、10-2=8、6+4=10，正解為 ②(6+4)。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "小灰一走進餐廳，看見牆上的時鐘，長針正好指著 6，短針指在 12 和 1 中間，請問他走進餐廳的時間是下列哪一個？",
    "keywordsHighlight": [
      "長針正好指著 6",
      "12 和 1 中間"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 12,
        "m": 30,
        "highlightRange": [
          12,
          1
        ]
      }
    ],
    "options": [
      "① 1 點半",
      "② 6 點",
      "③ 12 點半"
    ],
    "answer": 2,
    "check": {
      "kind": "clock",
      "h": 12,
      "m": 30
    },
    "steps3": [
      "① 長針指著 6 代表「點半」。",
      "② 短針在 12 和 1 中間，剛剛走過 12，還沒走到 1！",
      "③ 所以現在是 ③ 12 點半（最常被誤看成 1 點半的大陷阱喔）！"
    ],
    "parentTip": "12 和 1 之間不像 3 和 4 可以直接取數字小的 3，提醒孩子 12 之後是 1，還沒走到 1 就是 12 點半！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "一天之內，下面哪一件事情「最晚」發生？",
    "keywordsHighlight": [
      "最晚發生"
    ],
    "visuals": [],
    "options": [
      "① 上午 8 點鐘到學校",
      "② 晚上 7 點鐘吃晚餐",
      "③ 下午 4 點鐘放學"
    ],
    "answer": 1,
    "steps3": [
      "① 把一天的時間排一排：上午 8 點上學（最早）➔ 下午 4 點放學 ➔ 晚上 7 點吃晚餐。",
      "② 所以最晚發生的是 ② 晚上 7 點鐘吃晚餐！"
    ],
    "parentTip": "從上午、下午、晚上判斷發生順序。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖數數看，現在有幾根紅蘿蔔？要「再放進去幾根」紅蘿蔔，才會剛好是 20 根？",
    "keywordsHighlight": [
      "再放進去幾根",
      "剛好是 20 根"
    ],
    "image": "images/exams/114_mingyi_q_carrots.png",
    "visuals": [],
    "options": [
      "① 4 根",
      "② 3 根",
      "③ 2 根"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 20
    },
    "steps3": [
      "① 一排一排數紅蘿蔔：第一排 6 根、第二排 6 根、第三排 4 根 ➔ 共有 16 根！",
      "② 從 16 接著往後數到 20：17、18、19、20，一共數了 4 根！",
      "③ 所以要再放進去 ① 4 根。"
    ],
    "parentTip": "數圖片時先數滿一排有幾根，再接著數後面零散的，最後往前補數到 20。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照順序填填看：1. 倒數「30 — 29 — （甲） — （乙） — （丙）」；3. 倒數「（丁） — （戊） — （己） — 18 — 17」，其中丙和丁分別是多少？",
    "keywordsHighlight": [
      "30",
      "29",
      "18",
      "17"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          30,
          29,
          null,
          null,
          null
        ],
        "step": -1,
        "showStepLabel": true
      }
    ],
    "options": [
      "丙＝26，丁＝21",
      "丙＝27，丁＝20",
      "丙＝26，丁＝14"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 26
    },
    "steps3": [
      "① 30、29 往後倒數三格：28、27、26（丙＝26）。",
      "② 17 往左走（數字變大）：17 ← 18 ← 19(己) ← 20(戊) ← 21(丁)！",
      "③ 所以 丙＝26、丁＝21！"
    ],
    "parentTip": "當空白出現在「18、17」的左邊時，往左邊推回去要越加越大（19、20、21），很容易倒寫成 16、15、14！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "心算連發：「0＋8＝（　）」、「6－6＝（　）」、「9－0＝（　）」、「10－5＝（　）」，四題答案依序是多少？",
    "keywordsHighlight": [
      "0＋8",
      "6－6",
      "9－0"
    ],
    "visuals": [],
    "options": [
      "8、0、9、5",
      "0、0、9、5",
      "8、6、0、5"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 5,
      "expected": 5
    },
    "steps3": [
      "① 0＋8＝8；6－6＝0。",
      "② 9－0＝9；10－5＝5。",
      "③ 依序是 8、0、9、5！"
    ],
    "parentTip": "集中練習和 0 有關的四則算式，非常容易粗心。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把數字【26，14，19，30，23】從「小」排到「大」，點選正確順序 1 → 5：",
    "keywordsHighlight": [
      "從小排到大"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "n1",
        "label": "14"
      },
      {
        "id": "n2",
        "label": "19"
      },
      {
        "id": "n3",
        "label": "23"
      },
      {
        "id": "n4",
        "label": "26"
      },
      {
        "id": "n5",
        "label": "30"
      }
    ],
    "answer": [
      "n1",
      "n2",
      "n3",
      "n4",
      "n5"
    ],
    "check": {
      "kind": "seq",
      "expected": 5
    },
    "steps3": [
      "① 先看 1 個十的：14 ＜ 19。",
      "② 再看 2 個十的：23 ＜ 26；最後 3 個十的 30 最大！",
      "③ 14 → 19 → 23 → 26 → 30。"
    ],
    "parentTip": "按十位數分組比較，5 個數就能快速排好。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "哪一個鐘面是對的？\n(1) 爸爸晚上 7 點鐘下班回家。 (2) 小飛下午 2 點半上舞蹈課。",
    "keywordsHighlight": [
      "7 點鐘",
      "2 點半"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 7,
        "m": 0
      },
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 2,
        "m": 30,
        "highlightRange": [
          2,
          3
        ]
      }
    ],
    "options": [
      "7 點鐘：長針指 12、短針指 7；2 點半：長針指 6、短針在 2 和 3 中間",
      "7 點鐘：長針指 7、短針指 12；2 點半：短針在 1 和 2 中間",
      "7 點鐘：長針指 12、短針指 7；2 點半：短針在 1 和 2 中間"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 2,
      "m": 30
    },
    "steps3": [
      "① 7 點鐘是整點：長針要指 12，短針指 7（長短針看反就變陷阱啦）。",
      "② 2 點半是半點：長針指 6，短針必須在 2 和 3 中間（若在 1 和 2 中間是 1 點半喔）！"
    ],
    "parentTip": "原卷用左右兩個很像的時鐘考孩子長短針與 1 點半/2 點半的辨別。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "時鐘的短針指著 4，長針指著 12，這是幾點鐘？",
    "keywordsHighlight": [
      "短針指著 4",
      "長針指著 12"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "exact",
        "h": 4,
        "m": 0
      }
    ],
    "options": [
      "4 點鐘",
      "12 點鐘",
      "4 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 4,
      "m": 0
    },
    "steps3": [
      "① 短針（時針）指著 4，長針（分針）指著 12。",
      "② 長針指 12 是整點 ➔ 4 點鐘！"
    ],
    "parentTip": "看清原卷第二頁第 4 題鐘面即為 4 點鐘。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "看這串 S 型排列的圖案（箭頭處是第 14 個灰色 ▲，一直排到最後一個白色 ♡）：排在第 21 個的圖案是什麼？它的後面共排了幾個圖案？",
    "keywordsHighlight": [
      "第 14 個",
      "第 21 個",
      "後面共排了"
    ],
    "image": "images/exams/114_mingyi_q_pattern.png",
    "visuals": [],
    "options": [
      "白色三角形 △，後面共排了 9 個圖案",
      "白色十字 ✕，後面共排了 9 個圖案",
      "白色三角形 △，後面共排了 10 個圖案"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 21
    },
    "steps3": [
      "① 從第 14 個（灰色 ▲）順著線條點數：上排往右 15◆、16●、17半圓、18⇧；轉彎到中排「往左數」：19♥、20白✕、21白△！",
      "② 繼續往下數到最後一個白色 ♡：22★、23○、24✖、25■、26☆、27☁、28□、29半圓、30♡。",
      "③ 所以第 21 個是白色三角形 △，後面還有 22～30 共 9 個圖案！"
    ],
    "parentTip": "蛇行隊伍在第二排要「從右往左數」，超多小孩不小心繼續由左往右數！請用手指順著黑線滑動點數。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 4,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "延續同一張 S 型圖案圖：灰色十字（✖）排在第幾個？灰色愛心（♥）排在第幾個？排在白色星星（☆）後面一個的圖案又在第幾個？",
    "keywordsHighlight": [
      "灰色十字",
      "灰色愛心",
      "☆ 後面一個"
    ],
    "image": "images/exams/114_mingyi_q_pattern.png",
    "visuals": [],
    "options": [
      "灰色十字第 24 個；灰色愛心第 19 個；☆ 後面一個是第 27 個",
      "灰色十字第 19 個；灰色愛心第 24 個；☆ 後面一個是第 27 個",
      "灰色十字第 24 個；灰色愛心第 19 個；☆ 後面一個是第 24 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 27
    },
    "steps3": [
      "① 沿著黑線標上所有序號：第 19 個是灰色愛心 ♥。",
      "② 中排最左邊第 24 個是灰色十字 ✖。",
      "③ 下排往右：25■、26☆、後面一個灰色雲朵正是第 27 個！"
    ],
    "parentTip": "只要在圖上把每個圖案的號碼 14～30 都寫出來，全部小題一秒答對！（註：原 PDF 隱藏層 24 誤植於第(3)小題位置）",
    "pdfErrataNote": "114 明義五、1(3) PDF 隱藏層誤置 24，依 S 型線條從第 14 個起點實數：☆為第 26 個，其後一個為第 27 個。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "文具店的架子上有 14 枝自動鉛筆和 12 個橡皮擦。比比看誰比較多？多幾個？",
    "keywordsHighlight": [
      "14 枝",
      "12 個",
      "比較多"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 14,
        "bottomCount": 12,
        "topLabel": "自動鉛筆",
        "bottomLabel": "橡皮擦"
      }
    ],
    "options": [
      "自動鉛筆比較多（多 2 個）",
      "橡皮擦比較多（多 2 個）",
      "一樣多"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 14
    },
    "steps3": [
      "① 比較 14 和 12：都是 1 個十，4 比 2 大，所以 14 ＞ 12。",
      "② 一對一畫 ○ 對齊後，自動鉛筆多出 2 個！",
      "③ 自動鉛筆比較多。"
    ],
    "parentTip": "30 以內的比多少，先用十格畫圈一對一比對最直觀。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "素養題：郵差正在送信，看門牌規律找一找，哪一間房子是「27 號」？（點選房子代號）",
    "keywordsHighlight": [
      "27 號",
      "代號"
    ],
    "image": "images/exams/114_mingyi_q_house.png",
    "visuals": [],
    "tapItems": [
      {
        "id": "bo",
        "label": "ㄅ（上排最左邊）",
        "emoji": "🏠"
      },
      {
        "id": "po",
        "label": "ㄆ（上排中間）",
        "emoji": "🏠"
      },
      {
        "id": "mo",
        "label": "ㄇ（下排左邊第 2 間）",
        "emoji": "🏠"
      },
      {
        "id": "fo",
        "label": "ㄈ（下排中間）",
        "emoji": "🏠"
      }
    ],
    "answer": "bo",
    "check": {
      "kind": "count",
      "expected": 27
    },
    "steps3": [
      "① 看看馬路對面（上排）的門牌號碼，從右邊往左邊看：17、19、21、ㄆ、25、ㄅ。",
      "② 上排全部都是單數，每往左一間就多 2（17 → 19 → 21 → 23 → 25 → 27）！",
      "③ ㄆ 是 23 號，最左邊的 ㄅ 正是 27 號！（下排 14、16、18、20、ㄈ=22、24、ㄇ=26、28 則是雙數排）"
    ],
    "parentTip": "台灣門牌「一邊單數、一邊雙數，每次跳 2」的超棒生活素養題！先找出 25 左邊那間就是 27。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "素養題 (1)：明岳有 8 張獎勵卡，今天要跟老師換小禮物。他先用 3 張獎勵卡換了 1 把尺，又用 4 張獎勵卡換了 1 個橡皮擦，他「共用了」幾張獎勵卡換小禮物？請排出算式。",
    "keywordsHighlight": [
      "先用 3 張",
      "又用 4 張",
      "共用了幾張"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 4,
        "leftLabel": "換尺",
        "rightLabel": "換橡皮擦"
      }
    ],
    "answer": "3+4=7",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 4,
      "expected": 7
    },
    "steps3": [
      "① 先看這一小題問的是「共用了幾張獎勵卡」，跟原來有 8 張無關！",
      "② 換尺用掉 3 張 ＋ 換橡皮擦用掉 4 張：3 ＋ 4 ＝ 7。",
      "③ 一共用了 7 張獎勵卡！"
    ],
    "parentTip": "註：原卷 PDF 隱藏層曾殘留誤植算式「3+5=8」，依題文 3 張和 4 張獨立精算正解為 3+4=7。",
    "pdfErrataNote": "114 明義素養六、2(1) PDF 隱藏層誤植 3+5=8，題目明寫「先用3張…又用4張」，正解為 3+4=7。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "素養題 (2)：承上題，明岳本來有 8 張獎勵卡，用掉了 7 張換小禮物之後，他還剩下幾張獎勵卡？請排出算式。",
    "keywordsHighlight": [
      "有 8 張",
      "用掉了 7 張",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 7
      }
    ],
    "answer": "8-7=1",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 7,
      "expected": 1
    },
    "steps3": [
      "① 明岳本來總共有 8 張獎勵卡。",
      "② 扣掉剛剛共換掉的 7 張：8 － 7 ＝ 1。",
      "③ 還剩下 1 張獎勵卡！"
    ],
    "parentTip": "註：原卷 PDF 隱藏層曾殘留誤植算式「10-8=2」，依明岳本來有 8 張並用去 7 張，正解為 8-7=1。",
    "pdfErrataNote": "114 明義素養六、2(2) PDF 隱藏層誤植 10-8=2，依題文原有 8 張扣掉共用 7 張，正解為 8-7=1。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "聖誕老公公的袋子裡原來有 5 份禮物，送出去 3 份，袋子裡還剩下幾份禮物？請排出算式。",
    "keywordsHighlight": [
      "原來有 5 份",
      "送出去 3 份",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 5,
        "take": 3
      }
    ],
    "answer": "5-3=2",
    "check": {
      "kind": "sub",
      "a": 5,
      "b": 3,
      "expected": 2
    },
    "steps3": [
      "① 送出去變少了，用減法。",
      "② 5 － 3 ＝ 2，還剩下 2 份禮物。"
    ],
    "parentTip": "基礎減法應用題。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "桌上有 2 個盒子，第 1 盒裡面有 7 個銅鑼燒，第 2 盒裡面沒有銅鑼燒，2 個盒子合起來有幾個銅鑼燒？請排出算式。",
    "keywordsHighlight": [
      "7 個",
      "沒有銅鑼燒",
      "合起來"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 7,
        "right": 0,
        "leftLabel": "第 1 盒",
        "rightLabel": "第 2 盒"
      }
    ],
    "answer": "7+0=7",
    "check": {
      "kind": "add",
      "a": 7,
      "b": 0,
      "expected": 7
    },
    "steps3": [
      "① 第 2 盒「沒有銅鑼燒」就是 0 個！",
      "② 兩盒合起來：7 ＋ 0 ＝ 7，共有 7 個銅鑼燒。"
    ],
    "parentTip": "不要被「桌上有 2 個盒子」的 2 干擾去寫 7＋2 喔！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 4,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "冰箱裡有 4 瓶果汁、2 瓶紅茶和 6 瓶牛奶，果汁比牛奶少幾瓶？請排出算式。（小心多餘資訊！）",
    "keywordsHighlight": [
      "4 瓶果汁",
      "6 瓶牛奶",
      "少幾瓶"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 6,
        "bottomCount": 4,
        "topLabel": "牛奶",
        "bottomLabel": "果汁"
      }
    ],
    "answer": "6-4=2",
    "check": {
      "kind": "cmp_diff",
      "a": 6,
      "b": 4,
      "expected": 2
    },
    "steps3": [
      "① 題目只問「果汁」和「牛奶」，所以 2 瓶紅茶是多餘條件，不要管它！",
      "② 比少幾瓶要用大數減小數：6 － 4 ＝ 2。",
      "③ 果汁比牛奶少 2 瓶！"
    ],
    "parentTip": "先圈出題目問的兩個主角「果汁」和「牛奶」，再找這兩個的數字相減！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "籃子裡有 8 條藍繩子，小皮又放進去 2 條白繩子，請問籃子裡現在有幾條繩子？請排出算式。",
    "keywordsHighlight": [
      "8 條",
      "又放進去 2 條",
      "現在有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 8,
        "right": 2,
        "leftLabel": "藍繩子",
        "rightLabel": "白繩子"
      }
    ],
    "answer": "8+2=10",
    "check": {
      "kind": "add",
      "a": 8,
      "b": 2,
      "expected": 10
    },
    "steps3": [
      "① 又放進去 2 條，數量變多用加法。",
      "② 8 ＋ 2 ＝ 10，現在有 10 條繩子！"
    ],
    "parentTip": "8 和 2 湊成 10。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_MINGYI-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_mingyi",
    "alsoInSchools": [],
    "level": 2,
    "qType": "handdraw",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "紙筆畫圖挑戰：文具店有 14 枝自動鉛筆和 12 個橡皮擦，請在白紙上對齊畫出 ○，找出誰比較多、多幾個？",
    "keywordsHighlight": [
      "畫 ○",
      "比一比"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 14,
        "bottomCount": 12,
        "topLabel": "自動鉛筆",
        "bottomLabel": "橡皮擦"
      }
    ],
    "answer": "自動鉛筆畫 14 個 ○、橡皮擦畫 12 個 ○，上下一對一連起來，自動鉛筆多出 2 個。",
    "steps3": [
      "① 第一排畫 14 個 ○，每 5 個或 10 個空一小格更好數。",
      "② 第二排對齊下面畫 12 個 ○，前面 12 個畫線配對。",
      "③ 多出 2 個沒有配對，所以自動鉛筆比較多！"
    ],
    "parentTip": "超過 10 個畫 ○ 時，教孩子「10 個圈一組或 5 個隔一點空隙」，畫起來才不會眼花錯位。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "按照順序填填看：(1) （甲）→ 14 → 15 → 16 → 17 →（乙）；(2) 30 → 29 →（丙）→ 27 → 26 →（丁）。空格分別是多少？",
    "keywordsHighlight": [
      "14",
      "17",
      "30",
      "29",
      "27",
      "26"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          null,
          14,
          15,
          16,
          17,
          null
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "甲＝13、乙＝18；丙＝28、丁＝25",
      "甲＝15、乙＝18；丙＝28、丁＝25",
      "甲＝13、乙＝18；丙＝26、丁＝25"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 28
    },
    "steps3": [
      "① 第 (1) 題順數：13 → 14 → 15 → 16 → 17 → 18（甲＝13、乙＝18）。",
      "② 第 (2) 題倒數：30 → 29 → 28 → 27 → 26 → 25（丙＝28、丁＝25）。"
    ],
    "parentTip": "先確認每組數列是由小到大還是由大到小。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "分一分，合一合：(1) 10 可以分成 6 和（甲）；(2) 2 和（乙）合起來是 10。甲和乙分別是多少？",
    "keywordsHighlight": [
      "10",
      "分成",
      "合起來"
    ],
    "visuals": [],
    "options": [
      "甲＝4，乙＝8",
      "甲＝5，乙＝8",
      "甲＝4，乙＝7"
    ],
    "answer": 0,
    "check": {
      "kind": "split10",
      "a": 6,
      "b": 4
    },
    "steps3": [
      "① 10 － 6 ＝ 4，所以 10 分成 6 和 4（甲＝4）。",
      "② 10 － 2 ＝ 8，所以 2 和 8 合起來是 10（乙＝8）。"
    ],
    "parentTip": "10 的分與合：4 配 6、2 配 8。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "桌上全部有 22 枝鉛筆，放進 1 枝，共有（　）枝鉛筆，再放進 1 枝，共有（　）枝鉛筆？",
    "keywordsHighlight": [
      "22 枝",
      "放進 1 枝",
      "再放進 1 枝"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "number_line",
        "numbers": [
          22,
          null,
          null
        ],
        "step": 1,
        "showStepLabel": true
      }
    ],
    "options": [
      "23 枝；24 枝",
      "21 枝；20 枝",
      "23 枝；25 枝"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 24
    },
    "steps3": [
      "① 22 枝放進 1 枝 ➔ 23 枝。",
      "② 23 枝再放進 1 枝 ➔ 24 枝！"
    ],
    "parentTip": "每次放進 1 個就是往後順數 1 個數。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "看題目敘述：左邊盤子裡有 5 顆蘋果，右邊盤子是空的（0 顆蘋果），兩個盤子合起來有幾顆蘋果？請排出算式。",
    "keywordsHighlight": [
      "5 顆",
      "0 顆",
      "合起來"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 0,
        "leftLabel": "左盤",
        "rightLabel": "右盤"
      }
    ],
    "answer": "5+0=5",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 0,
      "expected": 5
    },
    "steps3": [
      "① 右邊空盤子裡面沒有蘋果，代表 0 顆！",
      "② 5 ＋ 0 ＝ 5，合起來有 5 顆蘋果。"
    ],
    "parentTip": "空盤子＝0，是康軒 U7 介紹 0 的加法最重要的課本例題！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "有 5 朵鬱金香和 4 朵小花，一共是幾朵花？請排出加法算式。",
    "keywordsHighlight": [
      "5 朵",
      "4 朵",
      "一共是"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 5,
        "right": 4,
        "leftLabel": "鬱金香",
        "rightLabel": "小花"
      }
    ],
    "answer": "5+4=9",
    "check": {
      "kind": "add",
      "a": 5,
      "b": 4,
      "expected": 9
    },
    "steps3": [
      "① 把 5 朵和 4 朵合起來，用加法。",
      "② 5 ＋ 4 ＝ 9，一共是 9 朵花。"
    ],
    "parentTip": "從 5 往上數 4 個：6、7、8、9。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "小桃子一家人去爬山，時鐘的短針指在 9 和 10 中間，長針指著 6，現在是上午幾點幾分？",
    "keywordsHighlight": [
      "9 和 10 中間",
      "長針指著 6"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 9,
        "m": 30,
        "highlightRange": [
          9,
          10
        ]
      }
    ],
    "options": [
      "上午 9 點半",
      "上午 10 點半",
      "上午 6 點半"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 9,
      "m": 30
    },
    "steps3": [
      "① 長針指著 6 代表半點。",
      "② 短針在 9 和 10 中間，還沒走到 10。",
      "③ 所以是上午 9 點半！"
    ],
    "parentTip": "複習「還沒超過下一個數字，讀較小的 9」。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "tap_select",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看看圖片裡的四個物品，哪些「可以堆疊，也可以滾動」？把它們都點選出來！",
    "keywordsHighlight": [
      "可以堆疊",
      "也可以滾動"
    ],
    "image": "images/exams/114_taozijiao_q_roll.png",
    "visuals": [],
    "tapItems": [
      {
        "id": "1",
        "label": "① 茶葉圓罐",
        "emoji": ""
      },
      {
        "id": "2",
        "label": "② 番茄罐頭",
        "emoji": ""
      },
      {
        "id": "3",
        "label": "③ 比薩三角盒",
        "emoji": ""
      },
      {
        "id": "4",
        "label": "④ 正方禮物盒",
        "emoji": ""
      }
    ],
    "answer": [
      "1",
      "2"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 比薩三角盒和禮物盒都是平平的面，可以堆疊，但不能滾動！",
      "② 圓柱體（茶葉罐、番茄罐頭）上下有平平的圓面可以疊起來，側邊是彎彎的面放倒就能滾動！",
      "③ 所以選 ① 茶葉圓罐和 ② 番茄罐頭！"
    ],
    "parentTip": "圓柱體同時擁有平面與曲面，因此既可堆疊又可滾動。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "在學校時，「上課」和「下課」哪一個活動花的時間比較「短」？",
    "keywordsHighlight": [
      "時間比較短"
    ],
    "visuals": [],
    "options": [
      "下課比較短",
      "上課比較短",
      "一樣長"
    ],
    "answer": 0,
    "steps3": [
      "① 國小上一節課要 40 分鐘，感覺比較久。",
      "② 下課時間只有 10 分鐘（一下子鐘聲就響了），所以花的時間比較短！"
    ],
    "parentTip": "小一日常時間感受體驗：上課時間長、下課時間短。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看這三個漢堡圖：「最厚的漢堡」和「最薄的漢堡」都被吃掉了，請問剩下哪一個漢堡？",
    "keywordsHighlight": [
      "最厚的",
      "最薄的",
      "被吃掉",
      "剩下"
    ],
    "image": "images/exams/114_taozijiao_q_burgers.png",
    "visuals": [],
    "options": [
      "最右邊的漢堡",
      "最左邊的漢堡",
      "中間的漢堡"
    ],
    "answer": 0,
    "steps3": [
      "① 先排厚薄：中間（2層肉+生菜+蛋最厚）＞ 右邊（中等）＞ 左邊（只有一層最薄）。",
      "② 最厚的中間和最薄的左邊都被吃掉了！",
      "③ 剩下的就是「不厚也不薄」的最右邊漢堡！"
    ],
    "parentTip": "逆向思維小陷阱！把最厚和最薄都劃掉，留下的就是中間厚度那一個。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "看圖片裡的小火車，三角形、長方形、圓形各有幾個？",
    "keywordsHighlight": [
      "三角形",
      "長方形",
      "圓形"
    ],
    "image": "images/exams/114_taozijiao_q_train.png",
    "visuals": [],
    "options": [
      "三角形 3 個、長方形 6 個、圓形 6 個",
      "三角形 3 個、長方形 4 個、圓形 4 個",
      "三角形 2 個、長方形 6 個、圓形 6 個"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 6
    },
    "steps3": [
      "① 數三角形：左車廂內 1 個 ＋ 右車廂內 1 個 ＋ 煙囪頂蓋 1 個 ＝ 3 個。",
      "② 數長方形：左車廂 1、右車廂 1、車頂 1、連接桿 1、兩根煙囪 2，共 6 個！",
      "③ 數圓形：下面 4 個大車輪 ＋ 左車頂 1 個 ＋ 右煙囪頂 1 個 ＝ 6 個！"
    ],
    "parentTip": "仔細區分上面飄在煙囪/車頂的圓形與下面 4 個輪子，不要只算輪子喔！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看看這三位小朋友（太陽、星星、月亮）：三個人頭頂看起來幾乎一樣高，但腳底踩的箱子不一樣！誰本來「比較高」？",
    "keywordsHighlight": [
      "腳底",
      "比較高"
    ],
    "image": "images/exams/114_taozijiao_q_height.png",
    "visuals": [],
    "options": [
      "太陽（沒踩箱子）",
      "星星（踩高箱子）",
      "月亮（踩矮箱子）"
    ],
    "answer": 0,
    "steps3": [
      "① 先看頭頂，三個人都差不多碰到同樣高度。",
      "② 再看腳底下：太陽直接站在地板上，星星踩著最高的箱子、月亮踩著矮箱子。",
      "③ 不用踩箱子就跟別人一樣高，代表「太陽」真正身高最高！"
    ],
    "parentTip": "「踩箱子比高矮」是一年級期中/期末必考邏輯題，一定要先低頭看腳底！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "桌子上有 9 個蛋糕和 6 個甜甜圈，甜甜圈比蛋糕少幾個？請排出減法算式。",
    "keywordsHighlight": [
      "9 個蛋糕",
      "6 個甜甜圈",
      "少幾個"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 9,
        "bottomCount": 6,
        "topLabel": "蛋糕",
        "bottomLabel": "甜甜圈"
      }
    ],
    "answer": "9-6=3",
    "check": {
      "kind": "cmp_diff",
      "a": 9,
      "b": 6,
      "expected": 3
    },
    "steps3": [
      "① 甜甜圈 6 個比蛋糕 9 個少。",
      "② 算少幾個用大數減小數：9 － 6 ＝ 3，少 3 個！"
    ],
    "parentTip": "上下畫 ○ 對齊比較，多出 3 個就知道少 3 個。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "請 10 個、10 個圈起來，數一數圖裡一共有幾隻章魚？",
    "keywordsHighlight": [
      "10 個、10 個圈起來",
      "共有幾隻"
    ],
    "image": "images/exams/114_taozijiao_q_octopus.png",
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "bundle_circles",
        "count": 20,
        "caption": "上排 10 隻一圈，下排 10 隻一圈"
      }
    ],
    "options": [
      "20 隻",
      "19 隻",
      "18 隻"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 20
    },
    "steps3": [
      "① 先數上面那一整排：1、2、3、4、5、6、7、8、9、10，剛好 10 隻圈成 1 圈！",
      "② 再數下面那一整排：也是 10 隻，圈成第 2 圈！",
      "③ 兩個 10 合起來就是 20 隻章魚！"
    ],
    "parentTip": "整齊排列時「10 個一圈」一眼就能看出有幾個十。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "order_sort",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "看三格漫畫：按照吹氣球發生的先後順序，由先到後排好 1 → 2 → 3：",
    "keywordsHighlight": [
      "先後順序"
    ],
    "image": "images/exams/114_taozijiao_q_balloon.png",
    "visuals": [],
    "orderItems": [
      {
        "id": "s1",
        "label": "左圖：小手拿著還沒吹氣的小氣球"
      },
      {
        "id": "s2",
        "label": "右圖：用力把氣球吹得大大的"
      },
      {
        "id": "s3",
        "label": "中圖：BONG！氣球吹太大破掉了"
      }
    ],
    "answer": [
      "s1",
      "s2",
      "s3"
    ],
    "check": {
      "kind": "seq",
      "expected": 3
    },
    "steps3": [
      "① 一開始氣球扁扁小小的，在嘴巴前面準備吹（左圖，第 1）。",
      "② 接著呼氣把氣球越吹越大圓滾滾（右圖，第 2）。",
      "③ 最後吹太大「BONG」一聲破掉了（中圖，第 3）！"
    ],
    "parentTip": "先觀察圖畫位置：第 3 個步驟其實畫在正中間喔（左→右→中）！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "想要剛好有「17 個 □」，現在已經畫了 15 個 □（上排 10 個＋下排 5 個），應該再畫掉還是補畫？",
    "keywordsHighlight": [
      "17 個",
      "補畫上去"
    ],
    "visuals": [],
    "options": [
      "補畫 2 個 □",
      "補畫 3 個 □",
      "畫掉 2 個 □"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 17
    },
    "steps3": [
      "① 上排 10 個加上下排 5 個，現在只有 15 個 □。",
      "② 還沒到 17 個，從 15 往後數：16、17 ➔ 還要補畫 2 個！"
    ],
    "parentTip": "利用 10 個一排快速看出現有 15 個，再補 2 個就到 17。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "把運動會三個比賽項目和對應的時鐘連起來！",
    "keywordsHighlight": [
      "上午 9 點",
      "上午 10 點",
      "下午 1 點半"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "趣味競賽：上午 9 點"
        },
        {
          "id": "l2",
          "label": "快樂跑：上午 10 點"
        },
        {
          "id": "l3",
          "label": "大隊接力：下午 1 點半"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "短針指 10、長針指 12"
        },
        {
          "id": "r2",
          "label": "短針指 9、長針指 12"
        },
        {
          "id": "r3",
          "label": "短針在 1 和 2 中間、長針指 6"
        }
      ]
    },
    "answer": {
      "l1": "r2",
      "l2": "r1",
      "l3": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 上午 9 點 ➔ 短針指 9、長針指 12。",
      "② 上午 10 點 ➔ 短針指 10、長針指 12。",
      "③ 下午 1 點半 ➔ 短針在 1 和 2 中間、長針指 6！"
    ],
    "parentTip": "整點看長針 12，半點看長針 6 且短針介於中間。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "三層書櫃要擺物品：(1) 小汽車放在從「上往下」數第 2 層；(2) 飛機放在從「上往下」數第 3 層；(3) 魔術方塊放在從「下往上」數第 3 層。請問最上層放了什麼？",
    "keywordsHighlight": [
      "從上往下數",
      "從下往上數"
    ],
    "visuals": [],
    "options": [
      "魔術方塊放在最上層（中間小汽車、最下層飛機）",
      "飛機放在最上層",
      "小汽車放在最上層"
    ],
    "answer": 0,
    "steps3": [
      "① 三層書櫃共有 3 層：從上往下是第 1 層（最上）、第 2 層（中間）、第 3 層（最下）。",
      "② 小汽車在「上往下第 2 層」＝中間層；飛機在「上往下第 3 層」＝最下層。",
      "③ 「從下往上數第 3 層」反過來就是最上層 ➔ 最上層放魔術方塊！"
    ],
    "parentTip": "上下層空間方位轉換！建議先在紙上畫三格櫃子把「上→下」跟「下→上」編號標上去。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "match_pairs",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "把算式答案相同的連起來！",
    "keywordsHighlight": [
      "答案相同",
      "連起來"
    ],
    "visuals": [],
    "matchPairs": {
      "left": [
        {
          "id": "l1",
          "label": "5 ＋ 3"
        },
        {
          "id": "l2",
          "label": "4 ＋ 3"
        },
        {
          "id": "l3",
          "label": "4 － 4"
        },
        {
          "id": "l4",
          "label": "9 － 3"
        }
      ],
      "right": [
        {
          "id": "r1",
          "label": "4 ＋ 4"
        },
        {
          "id": "r2",
          "label": "2 － 2"
        },
        {
          "id": "r3",
          "label": "7 － 1"
        },
        {
          "id": "r4",
          "label": "0 ＋ 7"
        }
      ]
    },
    "answer": {
      "l1": "r1",
      "l2": "r4",
      "l3": "r2",
      "l4": "r3"
    },
    "check": {
      "kind": "count",
      "expected": 4
    },
    "steps3": [
      "① 左排：5＋3＝8、4＋3＝7、4－4＝0、9－3＝6。",
      "② 右排：4＋4＝8、2－2＝0、7－1＝6、0＋7＝7。",
      "③ 同為 8、7、0、6 的各自連對！"
    ],
    "parentTip": "同數相減（4－4 和 2－2）答案都是 0，可直接互相配對！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小桃原有 8 張色紙，摺紙飛機用掉 3 張，小桃還剩下幾張色紙？請排出算式。",
    "keywordsHighlight": [
      "原有 8 張",
      "用掉 3 張",
      "還剩下"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "sub",
        "total": 8,
        "take": 3
      }
    ],
    "answer": "8-3=5",
    "check": {
      "kind": "sub",
      "a": 8,
      "b": 3,
      "expected": 5
    },
    "steps3": [
      "① 用掉 3 張變少了，用減法。",
      "② 8 － 3 ＝ 5，還剩下 5 張色紙。"
    ],
    "parentTip": "基本減法應用題。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小桃有 2 張貼紙，小新有 7 張貼紙，小桃比小新少幾張貼紙？請排出減法算式。",
    "keywordsHighlight": [
      "2 張",
      "7 張",
      "少幾張"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 7,
        "bottomCount": 2,
        "topLabel": "小新",
        "bottomLabel": "小桃"
      }
    ],
    "answer": "7-2=5",
    "check": {
      "kind": "cmp_diff",
      "a": 7,
      "b": 2,
      "expected": 5
    },
    "steps3": [
      "① 比少幾張，要用大數減小數。",
      "② 7 － 2 ＝ 5，小桃少 5 張貼紙！"
    ],
    "parentTip": "記得大數 7 要排在最前面。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q21",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "小桃投進 10 顆籃球，小新投進 7 顆籃球，小桃比小新多投進幾球？請排出算式。",
    "keywordsHighlight": [
      "10 顆",
      "7 顆",
      "多投進幾球"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 10,
        "bottomCount": 7,
        "topLabel": "小桃",
        "bottomLabel": "小新"
      }
    ],
    "answer": "10-7=3",
    "check": {
      "kind": "cmp_diff",
      "a": 10,
      "b": 7,
      "expected": 3
    },
    "steps3": [
      "① 比誰多投進幾球，也用減法！",
      "② 10 － 7 ＝ 3，多投 3 球！"
    ],
    "parentTip": "看到「比…多幾」不能用加，要用減法算差距！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_TAOZIJIAO-Q22",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_taozijiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "教室裡有 3 位小朋友，又走進來 5 位小朋友，教室裡現在有幾位小朋友？請排出算式。",
    "keywordsHighlight": [
      "3 位",
      "又走進來 5 位",
      "現在有"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 5,
        "leftLabel": "原來",
        "rightLabel": "走進來"
      }
    ],
    "answer": "3+5=8",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 5,
      "expected": 8
    },
    "steps3": [
      "① 又走進來表示人數變多，用加法。",
      "② 3 ＋ 5 ＝ 8，教室裡現在有 8 位小朋友。"
    ],
    "parentTip": "可以從 5 開始往上數 3 個：6、7、8。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q01",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把「比 22 大」的數全部點選出來！（注意：22 本身不算比 22 大喔！）",
    "keywordsHighlight": [
      "比 22 大"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "24",
        "label": "24",
        "emoji": ""
      },
      {
        "id": "11",
        "label": "11",
        "emoji": ""
      },
      {
        "id": "26",
        "label": "26",
        "emoji": ""
      },
      {
        "id": "15",
        "label": "15",
        "emoji": ""
      },
      {
        "id": "25",
        "label": "25",
        "emoji": ""
      }
    ],
    "answer": [
      "24",
      "26",
      "25"
    ],
    "check": {
      "kind": "count",
      "expected": 3
    },
    "steps3": [
      "① 先看十位數：11 和 15 只有 1 個十，一定比 22 小。",
      "② 24、26、25 十位都是 2，個位 4、6、5 都比 2 大！",
      "③ 所以要圈出 24、26、25 共三個數。"
    ],
    "parentTip": "教孩子先踢掉 1 開頭的數，再比 20 幾的個位數。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q02",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "把「比 18 小」的數全部點選出來！",
    "keywordsHighlight": [
      "比 18 小"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "20",
        "label": "20",
        "emoji": ""
      },
      {
        "id": "13",
        "label": "13",
        "emoji": ""
      },
      {
        "id": "30",
        "label": "30",
        "emoji": ""
      },
      {
        "id": "16",
        "label": "16",
        "emoji": ""
      },
      {
        "id": "25",
        "label": "25",
        "emoji": ""
      }
    ],
    "answer": [
      "13",
      "16"
    ],
    "check": {
      "kind": "count",
      "expected": 2
    },
    "steps3": [
      "① 20、30、25 都超過 18 了，不選。",
      "② 13 和 16 十位都是 1，個位 3 和 6 都比 8 小。",
      "③ 所以選 13 和 16！"
    ],
    "parentTip": "跟上一題相反，提醒看清楚「比…大」還是「比…小」。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q03",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "原卷第二大題：格子裡本來有 27 個橡皮擦（3 排×9 個），想變成「29 個橡皮擦」；另一格本來有 17 隻鳥（上排 9 隻、下排 8 隻），想變成「16 隻鳥」，應該怎麼修改？",
    "keywordsHighlight": [
      "29 個橡皮擦",
      "16 隻鳥"
    ],
    "visuals": [
      {
        "type": "ten_frame_bundle",
        "mode": "ten_frame",
        "count": 29,
        "caption": "29 有 2 個十和 9 個一"
      }
    ],
    "options": [
      "橡皮擦要補畫 2 個 ○；小鳥要畫掉 1 隻 X",
      "橡皮擦要畫掉 2 個 X；小鳥要補畫 1 個 ○",
      "橡皮擦要補畫 3 個 ○；小鳥要畫掉 2 隻 X"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 29
    },
    "steps3": [
      "① 27 個橡皮擦還沒到 29 個，從 27 往上數：28、29 ➔ 還要補畫 2 個 ○！",
      "② 17 隻鳥超過 16 隻了，多出 1 隻 ➔ 要畫掉 1 隻 X！",
      "③ 選第一個答案。"
    ],
    "parentTip": "多畫少補一定要先數出原本有多少個，再決定要畫掉還是補畫。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q04",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 4,
    "qType": "tap_select",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "來當時間小偵探！看看這四個動物時鐘，找出「壞掉的時鐘」是哪一個？（點選出來）",
    "keywordsHighlight": [
      "壞掉的時鐘"
    ],
    "image": "images/exams/114_zhongxiao_q_clocks.png",
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 9,
        "m": 30,
        "isBroken": true,
        "brokenHourAngle": 270,
        "brokenMinuteAngle": 180,
        "brokenReason": "長針指著 6（代表半點），但短針卻還停在 9 上面，沒有走到 9 和 10 中間！"
      }
    ],
    "tapItems": [
      {
        "id": "crab",
        "label": "🦀 螃蟹鐘（長12、短3）",
        "emoji": ""
      },
      {
        "id": "bear",
        "label": "🐻 小熊鐘（長6、短在7和8中間）",
        "emoji": ""
      },
      {
        "id": "pig",
        "label": "🐷 小豬鐘（長6、短正指著9）",
        "emoji": ""
      },
      {
        "id": "dino",
        "label": "🦕 恐龍鐘（長12、短5）",
        "emoji": ""
      }
    ],
    "answer": "pig",
    "steps3": [
      "① 螃蟹鐘是 3 點鐘、小熊鐘是 7 點半（短針確實指在 7 和 8 中間）、恐龍鐘是 5 點鐘，都正常！",
      "② 只有第 3 個小豬鐘！長針指著 6（9 點半），可是短針卻直直指著 9，沒有乖乖移動到 9 和 10 中間！",
      "③ 所以壞掉的時鐘是 🐷 小豬鐘！"
    ],
    "parentTip": "半點時短針一定要停在兩個數字的「正中間」，如果長針指 6 而短針還正指數字就是壞掉的時鐘！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q05",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "有 19 本書和 21 個書套，一本書包一個書套，書套夠不夠？",
    "keywordsHighlight": [
      "19 本書",
      "21 個書套",
      "書套夠不夠"
    ],
    "visuals": [],
    "options": [
      "夠（21 比 19 多）",
      "不夠（19 比 21 少）",
      "剛剛好"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 21
    },
    "steps3": [
      "① 19 本書需要 19 個書套。",
      "② 現在有 21 個書套，21 ＞ 19。",
      "③ 包完還多 2 個書套，所以「夠」！"
    ],
    "parentTip": "引導孩子看問句主詞「書套」的數量 21 和需求 19。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q06",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U0",
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "下面兩個時間的比較，哪一個說法全部都對？\n① 洗臉和洗澡，誰花的時間比較多？ ② 一小時和半小時，誰比較短？",
    "keywordsHighlight": [
      "時間比較多",
      "時間比較短"
    ],
    "visuals": [],
    "options": [
      "洗澡花的時間比較多；半小時比較短",
      "洗臉花的時間比較多；半小時比較短",
      "洗澡花的時間比較多；一小時比較短"
    ],
    "answer": 0,
    "steps3": [
      "① 洗澡要洗全身，比洗臉花的時間多。",
      "② 一小時是長針走一圈，半小時只走半圈，所以半小時比較短！"
    ],
    "parentTip": "建立一小時＞半小時的時間量感。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q07",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比較大小：(1) 「5＋2、5、5－2」最大與最小各是誰？ (2) 「10－5、10－0、10－10」最大與最小各是誰？",
    "keywordsHighlight": [
      "最大",
      "最小"
    ],
    "visuals": [],
    "options": [
      "(1) 最大 5＋2、最小 5－2；(2) 最大 10－0、最小 10－10",
      "(1) 最大 5、最小 5－2；(2) 最大 10－5、最小 10－10",
      "(1) 最大 5＋2、最小 5；(2) 最大 10－0、最小 10－5"
    ],
    "answer": 0,
    "steps3": [
      "① 算出第(1)組：5＋2＝7、5＝5、5－2＝3 ➔ 最大 5＋2，最小 5－2。",
      "② 算出第(2)組：10－5＝5、10－0＝10、10－10＝0 ➔ 最大 10－0，最小 10－10！"
    ],
    "parentTip": "其實不計算也能看感覺：同樣是 5，加上東西變大、減掉變小！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q08",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比較「7－1、7－2、7－3」哪一個答案最大？哪一個答案最小？",
    "keywordsHighlight": [
      "7－1",
      "7－2",
      "7－3",
      "最大",
      "最小"
    ],
    "visuals": [],
    "options": [
      "7－1 最大（是 6），7－3 最小（是 4）",
      "7－3 最大（是 6），7－1 最小（是 4）",
      "三個答案一樣大"
    ],
    "answer": 0,
    "check": {
      "kind": "sub",
      "a": 7,
      "b": 1,
      "expected": 6
    },
    "steps3": [
      "① 7－1＝6、7－2＝5、7－3＝4。",
      "② 原來都是 7 顆糖果，減掉越少顆剩下的就越多，減掉越多剩下的越少！",
      "③ 所以 7－1 最大、7－3 最小！"
    ],
    "parentTip": "引導孩子觀察「被減數相同，減越多剩越少」的數感規律。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q09",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "完成鐘面填充：(1) 短針指在 10 和 11 中間，長針指在（甲），是 10:30；(2) 現在是 11:00，再過一小時是（乙）。",
    "keywordsHighlight": [
      "10:30",
      "11:00",
      "再過一小時"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 10,
        "m": 30,
        "highlightRange": [
          10,
          11
        ]
      }
    ],
    "options": [
      "甲＝6；乙＝12:00（12 點鐘）",
      "甲＝12；乙＝12:00（12 點鐘）",
      "甲＝6；乙＝10:00（10 點鐘）"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 10,
      "m": 30
    },
    "steps3": [
      "① 10:30 就是 10 點半，長針指在 6（甲＝6）。",
      "② 11:00 往後再過 1 小時就是 12:00（12 點鐘）！"
    ],
    "parentTip": "同時熟悉文字鐘「10 點半」與數字鐘「10:30」的對照。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q10",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M1_DIR_ORD",
    "question": "排隊領取號碼牌後按照順序看醫生。小玉拿到「27 號」的號碼牌。小玉前面有幾個病人？小玉後面一位病人拿到幾號的號碼牌？",
    "keywordsHighlight": [
      "27 號",
      "前面有幾個",
      "後面一位"
    ],
    "visuals": [],
    "options": [
      "前面有 26 個病人，後面一位拿 28 號",
      "前面有 27 個病人，後面一位拿 28 號",
      "前面有 26 個病人，後面一位拿 26 號"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 28
    },
    "steps3": [
      "① 小玉是第 27 號，前面已經排了 1～26 號，所以有 26 個病人。",
      "② 排在小玉後面一位，號碼會再多 1，就是 28 號！"
    ],
    "parentTip": "生活看診領號碼牌題，區分「前面幾人（減1）」和「後面一號（加1）」。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q11",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "比 28 多 1 且比 30 少 1 的數是哪一個？",
    "keywordsHighlight": [
      "比 28 多 1",
      "比 30 少 1"
    ],
    "visuals": [],
    "options": [
      "29",
      "27",
      "30"
    ],
    "answer": 0,
    "check": {
      "kind": "seq",
      "expected": 29
    },
    "steps3": [
      "① 數數看：28、29、30。",
      "② 比 28 多 1 是 29，而且 29 比 30 少 1，完全符合！"
    ],
    "parentTip": "順倒數的夾擠描述練習。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q12",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "single",
    "misconceptionId": "M6_SHAPE_LOGIC",
    "question": "從 9 點鐘開始，長針走了「半圈」，這時是幾點幾分？",
    "keywordsHighlight": [
      "9 點鐘開始",
      "長針走了半圈"
    ],
    "visuals": [
      {
        "type": "clock_g1",
        "mode": "half",
        "h": 9,
        "m": 30,
        "highlightRange": [
          9,
          10
        ]
      }
    ],
    "options": [
      "9:30（9 點半）",
      "10:00（10 點鐘）",
      "9:00（9 點鐘）"
    ],
    "answer": 0,
    "check": {
      "kind": "clock",
      "h": 9,
      "m": 30
    },
    "steps3": [
      "① 長針走「半圈」代表過了半小時，會從 12 走到 6。",
      "② 9 點鐘過半小時就是 9 點半，電子鐘記作 9:30！"
    ],
    "parentTip": "同時對照中文「9 點半」與數字鐘「9:30」。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q13",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "tap_select",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "把算式答案「是 5」的卡片全部點選出來！",
    "keywordsHighlight": [
      "答案是 5"
    ],
    "visuals": [],
    "tapItems": [
      {
        "id": "a",
        "label": "7 － 3",
        "emoji": ""
      },
      {
        "id": "b",
        "label": "0 ＋ 5",
        "emoji": ""
      },
      {
        "id": "c",
        "label": "4 ＋ 1",
        "emoji": ""
      },
      {
        "id": "d",
        "label": "10 － 5",
        "emoji": ""
      },
      {
        "id": "e",
        "label": "8 － 3",
        "emoji": ""
      },
      {
        "id": "f",
        "label": "6 － 1",
        "emoji": ""
      }
    ],
    "answer": [
      "b",
      "c",
      "d",
      "e",
      "f"
    ],
    "check": {
      "kind": "count",
      "expected": 5
    },
    "steps3": [
      "① 7－3＝4（不是 5）。",
      "② 檢查剩下五個：0＋5＝5、4＋1＝5、10－5＝5、8－3＝5、6－1＝5！",
      "③ 共 5 張卡片都等於 5，全部選起來！"
    ],
    "parentTip": "練習心算找等於 5 的多種算式組合。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q14",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U9"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "order_sort",
    "misconceptionId": "M3_HALF_CLOCK",
    "question": "依忠孝國小第 7 大題的 4 個鐘面時刻，按照時間的先後順序排好 1 → 2 → 3 → 4：",
    "keywordsHighlight": [
      "時間先後順序"
    ],
    "visuals": [],
    "orderItems": [
      {
        "id": "t1",
        "label": "☀️ 上午 9 點鐘"
      },
      {
        "id": "t2",
        "label": "🕚 上午 11 點半"
      },
      {
        "id": "t3",
        "label": "🕒 下午 3 點鐘"
      },
      {
        "id": "t4",
        "label": "🕟 下午 4 點半"
      }
    ],
    "answer": [
      "t1",
      "t2",
      "t3",
      "t4"
    ],
    "check": {
      "kind": "seq",
      "expected": 4
    },
    "steps3": [
      "① 上午比下午早：上午 9 點鐘（1）➔ 上午 11 點半（2）。",
      "② 接著進入下午：下午 3 點鐘（3）➔ 下午 4 點半（4）！"
    ],
    "parentTip": "先認清楚上午與下午，再排數字順序。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q15",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7",
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M4_COUNT_SKIP",
    "question": "素養題：小亞要抓 10 條魚，看圖數一數，他的魚網現在只有幾條魚？還要再抓幾條才有 10 條魚？請用減法算式「10－現在的魚＝還要抓的魚」排出來！",
    "keywordsHighlight": [
      "10 條魚",
      "還要再抓"
    ],
    "image": "images/exams/114_zhongxiao_q_fishnet.png",
    "visuals": [],
    "answer": "10-8=2",
    "check": {
      "kind": "sub",
      "a": 10,
      "b": 8,
      "expected": 2
    },
    "steps3": [
      "① 數一數圖片裡魚網上的魚：左邊 4 條 ＋ 右邊 4 條 ＝ 現在只有 8 條魚！",
      "② 目標是抓 10 條，還差幾條？用 10 － 8 ＝ 2。",
      "③ 還要再抓 2 條魚！"
    ],
    "parentTip": "先點算圖片中的魚（8 條），再聯想 8 和 2 湊成 10！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q16",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小明吃了 3 片披薩，小星吃了 3 片披薩，兩個人共吃了幾片披薩？請排出算式。",
    "keywordsHighlight": [
      "3 片",
      "3 片",
      "共吃了"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "add",
        "left": 3,
        "right": 3,
        "leftLabel": "小明",
        "rightLabel": "小星"
      }
    ],
    "answer": "3+3=6",
    "check": {
      "kind": "add",
      "a": 3,
      "b": 3,
      "expected": 6
    },
    "steps3": [
      "① 把小明和小星吃的合起來，用加法。",
      "② 3 ＋ 3 ＝ 6，共吃了 6 片披薩！"
    ],
    "parentTip": "3＋3＝6 是很常見的倍數加法。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q17",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 3,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "操場上有 8 個人，其中有 5 個人是男生，有 3 個人是女生，男生比女生多幾個人？請排出算式。",
    "keywordsHighlight": [
      "5 個人是男生",
      "3 個人是女生",
      "多幾個人"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 5,
        "bottomCount": 3,
        "topLabel": "男生",
        "bottomLabel": "女生"
      }
    ],
    "answer": "5-3=2",
    "check": {
      "kind": "cmp_diff",
      "a": 5,
      "b": 3,
      "expected": 2
    },
    "steps3": [
      "① 要算「男生比女生多幾個」，只要用男生 5 人和女生 3 人比較，前面的 8 個人是全部總數不用進來運算！",
      "② 5 － 3 ＝ 2，男生多 2 個人！"
    ],
    "parentTip": "題幹同時給了總人數 8 與男女各自人數，提醒孩子別用 8 去減！",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q18",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U8"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "小均吃了 4 片餅乾，小雯沒有吃，小均比小雯多吃幾片餅乾？請排出算式。",
    "keywordsHighlight": [
      "4 片",
      "沒有吃",
      "多吃幾片"
    ],
    "visuals": [
      {
        "type": "dot_counter",
        "mode": "compare",
        "topCount": 4,
        "bottomCount": 0,
        "topLabel": "小均",
        "bottomLabel": "小雯"
      }
    ],
    "answer": "4-0=4",
    "check": {
      "kind": "cmp_diff",
      "a": 4,
      "b": 0,
      "expected": 4
    },
    "steps3": [
      "① 「沒有吃」就是 0 片！",
      "② 大數減小數：4 － 0 ＝ 4，多吃 4 片！"
    ],
    "parentTip": "結合「比多少」和「0 的減法」，記得寫出 4－0＝4。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q19",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U7"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 1,
    "qType": "formula_build",
    "misconceptionId": "M5_ZERO_INFO",
    "question": "樹上原來有 6 隻鳥，又飛來 3 隻後，樹上共有幾隻鳥？請排出算式。",
    "keywordsHighlight": [
      "6 隻",
      "又飛來 3 隻",
      "共有"
    ],
    "visuals": [],
    "answer": "6+3=9",
    "check": {
      "kind": "add",
      "a": 6,
      "b": 3,
      "expected": 9
    },
    "steps3": [
      "① 又飛來 3 隻代表變多，用加法。",
      "② 6 ＋ 3 ＝ 9，共有 9 隻鳥。"
    ],
    "parentTip": "基礎加法應用題。",
    "answerSource": "self_verified"
  },
  {
    "id": "114_ZHONGXIAO-Q20",
    "unitId": "EXAM_FINAL",
    "unitRefs": [
      "U6"
    ],
    "track": "exam",
    "sourceType": "exam",
    "schoolId": "114_zhongxiao",
    "alsoInSchools": [],
    "level": 2,
    "qType": "single",
    "misconceptionId": "M2_CMP_SIGN",
    "question": "老師有 25 張色紙，分給 23 個人，一個人分 1 張，色紙夠不夠？",
    "keywordsHighlight": [
      "25 張色紙",
      "23 個人",
      "夠不夠"
    ],
    "visuals": [],
    "options": [
      "夠（25 比 23 大）",
      "不夠（23 比 25 大）",
      "剛好分完"
    ],
    "answer": 0,
    "check": {
      "kind": "count",
      "expected": 25
    },
    "steps3": [
      "① 23 個人需要 23 張色紙。",
      "② 老師有 25 張，25 ＞ 23，還多出 2 張，所以「夠」！"
    ],
    "parentTip": "超過 20 的比較夠不夠，比個位 5 和 3 就能立刻判斷。",
    "answerSource": "self_verified"
  }
];
