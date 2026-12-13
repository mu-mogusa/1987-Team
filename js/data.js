/* =========================================================
 *  1987 Team — 網站資料檔
 *  ---------------------------------------------------------
 *  這個檔案管理網站標題與成員；主題專區請編輯 data/topics.json。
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
    memberPages: false,                      // 能不能點進成員個人頁：false = 鎖住，true = 開放
    en: { subtitle: "We set out from distant galaxies and met beneath the same night sky. Here we keep the name of every star, and the light we kindle together." },
    ja: { subtitle: "私たちはそれぞれ遠い銀河から旅立ち、同じ夜空の下で出会った。ここに、一つひとつの星の名前と、共に灯した光を記す。" }
  },

  /* ---------- 成員名冊 ---------- */
  staff: [
    {
      id: "mogusa",                                // 網址用的代號（英數字，不可重複）
      name: "茂谷紗 姆",
      role: "創辦人 / 創意總監",
      avatar: "images/member/mogusa.webp",                               // 照片，例如 "images/leo.jpg"
      summary: "把模糊的想法，變成清楚的方向。",   // 一句話簡介
      info: [                                   // 個人資料欄位，可自由增減
        { label: "英文名", value: "Mogusa Mu" },
        { label: "專長", value: "品牌策略" },
        { label: "加入", value: "2019" }
      ],
      bio: [                                    // 詳細介紹，每一段一個字串
        "1987 Team 的發起人，負責團隊的整體方向與創意把關。",
        "相信每一個專案都值得被認真對待，從第一次會議到最後一個像素。"
      ],
      en: {
        role: "Founder / Creative Director",
        summary: "Turning vague ideas into a clear direction.",
        info: [{ label: "English name", value: "Mogusa Mu" }, { label: "Expertise", value: "Brand Strategy" }, { label: "Joined", value: "2019" }],
        bio: ["The founder of 1987 Team, guiding the overall direction and creative quality.", "Believes every project deserves care — from the first meeting to the very last pixel."]
      },
      ja: {
        role: "創業者 / クリエイティブディレクター",
        summary: "ぼんやりした発想を、はっきりした方向へ。",
        info: [{ label: "英語名", value: "Mogusa Mu" }, { label: "専門", value: "ブランド戦略" }, { label: "加入", value: "2019" }],
        bio: ["1987 Team の発起人。チーム全体の方向性とクリエイティブの品質を担う。", "最初の打ち合わせから最後の1ピクセルまで、すべてのプロジェクトに真剣に向き合う。"]
      }
    },
    {
      id: "yeee",
      name: "亞音",
      role: "視覺設計師",
      avatar: "images/member/yeee.webp",
      summary: "用排版說故事的人。",
      info: [
        { label: "英文名", value: "Yeee" },
        { label: "專長", value: "視覺 / 動態設計" },
        { label: "加入", value: "2020" }
      ],
      bio: [
        "負責品牌視覺、介面設計與動態影像。",
        "喜歡在留白裡找答案，堅持細節會讓作品被記住。"
      ],
      en: {
        role: "Visual Designer",
        summary: "Someone who tells stories through layout.",
        info: [{ label: "English name", value: "Yeee" }, { label: "Expertise", value: "Visual / Motion Design" }, { label: "Joined", value: "2020" }],
        bio: ["Leads brand visuals, interface design and motion graphics.", "Finds answers in white space, and believes care for detail makes work memorable."]
      },
      ja: {
        role: "ビジュアルデザイナー",
        summary: "レイアウトで物語を語る人。",
        info: [{ label: "英語名", value: "Yeee" }, { label: "専門", value: "ビジュアル / モーションデザイン" }, { label: "加入", value: "2020" }],
        bio: ["ブランドビジュアル、UIデザイン、モーショングラフィックスを担当。", "余白の中に答えを探し、細部へのこだわりが作品を記憶に残すと信じている。"]
      }
    },
    {
      id: "liwei",
      name: "立委",
      role: "前端工程師",
      avatar: "images/member/liwei.webp",
      summary: "讓畫面動起來，而且動得剛剛好。",
      info: [
        { label: "英文名", value: "Li Wei" },
        { label: "專長", value: "互動網頁 / 動畫" },
        { label: "加入", value: "2021" }
      ],
      bio: [
        "把設計稿變成真正可以使用的網站與產品。",
        "在意每一毫秒的流暢度，也在意每一個使用者的感受。"
      ],
      en: {
        role: "Front-end Engineer",
        summary: "Making things move — and move just right.",
        info: [{ label: "English name", value: "Li Wei" }, { label: "Expertise", value: "Interactive Web / Animation" }, { label: "Joined", value: "2021" }],
        bio: ["Turns design mockups into websites and products people can actually use.", "Cares about every millisecond of smoothness, and about how every user feels."]
      },
      ja: {
        role: "フロントエンドエンジニア",
        summary: "画面を動かす、ちょうどいい具合に。",
        info: [{ label: "英語名", value: "Li Wei" }, { label: "専門", value: "インタラクティブWeb / アニメーション" }, { label: "加入", value: "2021" }],
        bio: ["デザインを、実際に使えるウェブサイトやプロダクトへと形にする。", "1ミリ秒の滑らかさにも、一人ひとりのユーザーの感覚にもこだわる。"]
      }
    },
    {
      id: "after",
      name: "After",
      role: "攝影 / 影像",
      avatar: "images/member/after.webp",
      summary: "按下快門前，先看見光。",
      info: [
        { label: "英文名", value: "After" },
        { label: "專長", value: "攝影 / 剪輯" },
        { label: "加入", value: "2022" }
      ],
      bio: [
        "負責團隊所有的影像內容，從產品攝影到品牌短片。",
        "相信一張好照片，勝過一千字的說明。"
      ],
      en: {
        role: "Photography / Video",
        summary: "Before the shutter, see the light.",
        info: [{ label: "English name", value: "After" }, { label: "Expertise", value: "Photography / Editing" }, { label: "Joined", value: "2022" }],
        bio: ["Handles all of the team's visual content, from product photography to brand films.", "Believes one good photo is worth a thousand words."]
      },
      ja: {
        role: "撮影 / 映像",
        summary: "シャッターを切る前に、光を見る。",
        info: [{ label: "英語名", value: "After" }, { label: "専門", value: "撮影 / 編集" }, { label: "加入", value: "2022" }],
        bio: ["製品撮影からブランドムービーまで、チームの映像コンテンツすべてを担当。", "一枚の良い写真は、千の言葉に勝ると信じている。"]
      }
    },
    {
      id: "mrmoon",
      name: "月亮先生",
      role: "專案企劃",
      avatar: "images/member/mrmoon.webp",
      summary: "讓每件事都準時、而且好好地發生。",
      info: [
        { label: "英文名", value: "Mr. Moon" },
        { label: "專長", value: "企劃 / 溝通" },
        { label: "加入", value: "2021" }
      ],
      bio: [
        "團隊與客戶之間的橋樑，負責時程、需求與所有的「然後呢？」。"
      ],
      en: {
        role: "Project Planner",
        summary: "Making sure everything happens on time — and happens well.",
        info: [{ label: "English name", value: "Mr. Moon" }, { label: "Expertise", value: "Planning / Communication" }, { label: "Joined", value: "2021" }],
        bio: ["The bridge between the team and our clients — in charge of schedules, requirements and every “what next?”."]
      },
      ja: {
        role: "プロジェクトプランナー",
        summary: "すべてを時間通りに、きちんと実現させる。",
        info: [{ label: "英語名", value: "Mr. Moon" }, { label: "専門", value: "企画 / コミュニケーション" }, { label: "加入", value: "2021" }],
        bio: ["チームとクライアントの架け橋。スケジュール、要件、そしてすべての「それで次は？」を担当。"]
      }
    }
  ]

  /* 主題專區已搬到 data/topics.json */
};
