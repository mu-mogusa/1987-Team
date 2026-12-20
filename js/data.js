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
