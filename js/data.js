/* =========================================================
 *  1987 Team — 網站資料檔
 *  ---------------------------------------------------------
 *  這個檔案管理網站標題與成員；主題專區請編輯 data/topics.json，
 *  成員的名字、英文名、作者標籤簡稱，和個人頁資訊卡（資料紙條、成員的話、背景故事）請編輯 data/profiles.json。
 *
 *  ◆ 新增成員：在 staff 陣列裡複製一整段 { ... }，貼在後面，
 *    每段之間要用逗號 , 隔開，並給它一個「不重複」的 id。
 *  ◆ 圖片：把圖片放進 images/ 資料夾，然後填 "images/檔名.jpg"。
 *    也可以直接填完整網址 "https://..."。
 *    留空 "" 會自動產生一張漸層預設圖（成員會顯示名字第一個字）。
 *    成員照片建議直式 3:4，主題圖片建議橫式或方形、寬 1600px 以上。
 *  ◆ 文字裡如果要用雙引號，請改用「」或 \"。
 *  ◆ 多語言：每段資料裡的 en:{...}（英文）、ja:{...}（日文）是翻譯，
 *    欄位名稱和中文一樣；沒填翻譯的欄位會直接顯示中文。
 * ========================================================= */

window.SITE_DATA = {

  /* ---------- 網站與主視覺 ---------- */
  site: {
    title: "1987 Team",
    subtitle: "我們各自從遙遠的星系出發，在同一片夜空下相遇。這裡記下每一顆星的名字，和我們一起點亮的光。",
    bannerImage: "",                         // 主視覺背景圖，例如 "images/banner.jpg"，留空為動態漸層
    memberPages: true,                       // 能不能點進成員個人頁：false = 鎖住，true = 開放
    en: { subtitle: "We set out from distant galaxies and met beneath the same night sky. Here we keep the name of every star, and the light we kindle together." },
    ja: { subtitle: "私たちはそれぞれ遠い銀河から旅立ち、同じ夜空の下で出会った。ここに、一つひとつの星の名前と、共に灯した光を記す。" }
  },

  /* ---------- 成員名冊 ---------- */
  staff: [
    {
      id: "momu",                                  // 網址用的代號（英數字，不可重複）
      role: "創辦人 / 創意總監",
      avatar: "images/member/mogusa.webp",                               // 照片，例如 "images/leo.jpg"
      fullBody: "images/member/mogusa-full.webp", // 個人頁左側的全身照，留空顯示空白相框
      works: [                                  // 下方書籤列：每個 { tab: 書籤名, items: [作品…] }，可自由增減
      { tab: "遊戲", en: { tab: "Games" }, ja: { tab: "ゲーム" }, items: [
          { title: "魔法研究生☆大冒險", author: ["yeee", "momu"], desc: "一款課堂用的多人角色扮演遊戲，帶大家體驗現實治療理論。每位學生用手機或電腦加入、抽一張任務卡，在每一幕故事裡做出選擇，承擔 HP 與 SAN 的代價。最後看誰完成了自己的目標，再一起討論選擇背後的需求與後果。", image: "images/topics/magic-grad-adventure.png", link: "https://pioneer-remove-recognize-salaries.trycloudflare.com/",
            en: { title: "Magic Graduate ☆ Adventure", desc: "A multiplayer classroom RPG that brings Reality Therapy to life. Students join from a phone or computer and draw a secret mission card. In every scene they make choices that cost HP and SAN. At the end, the class sees who reached their goal and talks about the needs and consequences behind each choice." }, ja: { title: "魔法研究生☆大冒険", desc: "リアリティセラピーを体験できる、授業向けのマルチプレイRPG。学生はスマホやパソコンから参加して任務カードを1枚引き、各シーンで選択をしてHPとSANの代償を負います。最後に誰が目標を達成したかを確かめ、選択の裏にある欲求と結果をみんなで話し合います。" } }
        ] },
      { tab: "劇本", en: { tab: "Scripts" }, ja: { tab: "シナリオ" }, items: [
          { title: "幽名犬心 Pet Cafe", desc: "一場為拯救寵物餐廳而展開的奇幻冒險。與狗狗建立羈絆、挑戰重重關卡、蒐集線索，揭開魔王與公主之間不為人知的秘密。適合 2～4 人遊玩的 CoC 7th 歡樂向 TRPG 劇本，遊玩時間約 3 小時。", image: "images/topics/pet-cafe.png", link: "https://ruby-cheddar-046.notion.site/Pet-Cafe-2db8b0b9bca88015b029f00c179b0287",
            en: { title: "幽名犬心 Pet Cafe", desc: "A whimsical adventure to save a struggling pet cafe. Bond with your canine companions, overcome challenges, gather clues, and uncover the hidden secret between the Demon King and the princess. A lighthearted Call of Cthulhu 7th Edition TRPG scenario for 2–4 players, with an estimated playtime of 3 hours." }, ja: { title: "幽名犬心 Pet Cafe", desc: "経営難に陥ったペットカフェを救うために始まる、愉快で不思議な冒険。犬たちとの絆を深め、数々の試練を乗り越え、手がかりを集めながら、魔王と姫の間に隠された秘密を解き明かそう。2～4人向け、プレイ時間約3時間のクトゥルフ神話TRPG第7版シナリオです。" } }
        ] },
      { tab: "插畫", en: { tab: "Art" }, ja: { tab: "イラスト" }, items: [] }
      ],
      summary: "把模糊的想法，變成清楚的方向。",   // 一句話簡介
      en: {
        role: "Founder / Creative Director",
        summary: "Turning vague ideas into a clear direction.",
      },
      ja: {
        role: "創業者 / クリエイティブディレクター",
        summary: "ぼんやりした発想を、はっきりした方向へ。",
      }
    },
    {
      id: "yeee",
      role: "視覺設計師",
      avatar: "images/member/yeee.webp",
      fullBody: "",                             // 個人頁左側的全身照，留空顯示空白相框
      works: [                                  // 下方書籤列：每個 { tab: 書籤名, items: [作品…] }，可自由增減
      { tab: "遊戲", en: { tab: "Games" }, ja: { tab: "ゲーム" }, items: [
          { title: "魔法研究生☆大冒險", author: ["yeee", "momu"], desc: "一款課堂用的多人角色扮演遊戲，帶大家體驗現實治療理論。每位學生用手機或電腦加入、抽一張任務卡，在每一幕故事裡做出選擇，承擔 HP 與 SAN 的代價。最後看誰完成了自己的目標，再一起討論選擇背後的需求與後果。", image: "images/topics/magic-grad-adventure.png", link: "https://pioneer-remove-recognize-salaries.trycloudflare.com/",
            en: { title: "Magic Graduate ☆ Adventure", desc: "A multiplayer classroom RPG that brings Reality Therapy to life. Students join from a phone or computer and draw a secret mission card. In every scene they make choices that cost HP and SAN. At the end, the class sees who reached their goal and talks about the needs and consequences behind each choice." }, ja: { title: "魔法研究生☆大冒険", desc: "リアリティセラピーを体験できる、授業向けのマルチプレイRPG。学生はスマホやパソコンから参加して任務カードを1枚引き、各シーンで選択をしてHPとSANの代償を負います。最後に誰が目標を達成したかを確かめ、選択の裏にある欲求と結果をみんなで話し合います。" } }
        ] },
      { tab: "劇本", en: { tab: "Scripts" }, ja: { tab: "シナリオ" }, items: [] },
      { tab: "插畫", en: { tab: "Art" }, ja: { tab: "イラスト" }, items: [] }
      ],
      summary: "用排版說故事的人。",
      en: {
        role: "Visual Designer",
        summary: "Someone who tells stories through layout.",
      },
      ja: {
        role: "ビジュアルデザイナー",
        summary: "レイアウトで物語を語る人。",
      }
    },
    {
      id: "liwei",
      role: "前端工程師",
      avatar: "images/member/liwei.webp",
      fullBody: "",                             // 個人頁左側的全身照，留空顯示空白相框
      works: [                                  // 下方書籤列：每個 { tab: 書籤名, items: [作品…] }，可自由增減
      { tab: "遊戲", en: { tab: "Games" }, ja: { tab: "ゲーム" }, items: [] },
      { tab: "劇本", en: { tab: "Scripts" }, ja: { tab: "シナリオ" }, items: [] },
      { tab: "插畫", en: { tab: "Art" }, ja: { tab: "イラスト" }, items: [] }
      ],
      summary: "讓畫面動起來，而且動得剛剛好。",
      en: {
        role: "Front-end Engineer",
        summary: "Making things move — and move just right.",
      },
      ja: {
        role: "フロントエンドエンジニア",
        summary: "画面を動かす、ちょうどいい具合に。",
      }
    },
    {
      id: "after",
      role: "攝影 / 影像",
      avatar: "images/member/after.webp",
      fullBody: "",                             // 個人頁左側的全身照，留空顯示空白相框
      works: [                                  // 下方書籤列：每個 { tab: 書籤名, items: [作品…] }，可自由增減
      { tab: "遊戲", en: { tab: "Games" }, ja: { tab: "ゲーム" }, items: [] },
      { tab: "劇本", en: { tab: "Scripts" }, ja: { tab: "シナリオ" }, items: [] },
      { tab: "插畫", en: { tab: "Art" }, ja: { tab: "イラスト" }, items: [] }
      ],
      summary: "按下快門前，先看見光。",
      en: {
        role: "Photography / Video",
        summary: "Before the shutter, see the light.",
      },
      ja: {
        role: "撮影 / 映像",
        summary: "シャッターを切る前に、光を見る。",
      }
    },
    {
      id: "mrmoon",
      role: "專案企劃",
      avatar: "images/member/mrmoon.webp",
      fullBody: "",                             // 個人頁左側的全身照，留空顯示空白相框
      works: [                                  // 下方書籤列：每個 { tab: 書籤名, items: [作品…] }，可自由增減
      { tab: "遊戲", en: { tab: "Games" }, ja: { tab: "ゲーム" }, items: [] },
      { tab: "劇本", en: { tab: "Scripts" }, ja: { tab: "シナリオ" }, items: [] },
      { tab: "插畫", en: { tab: "Art" }, ja: { tab: "イラスト" }, items: [] }
      ],
      summary: "讓每件事都準時、而且好好地發生。",
      en: {
        role: "Project Planner",
        summary: "Making sure everything happens on time — and happens well.",
      },
      ja: {
        role: "プロジェクトプランナー",
        summary: "すべてを時間通りに、きちんと実現させる。",
      }
    }
  ]

  /* 主題專區已搬到 data/topics.json */
};
