/* 成員個人頁：members/<id>/（tools/build-members.js 產生，<html data-member>）或舊網址 person.html?id=xxx */
(function () {
  const data = window.SITE_DATA || {};
  const staff = data.staff || [];
  const site = data.site || {};
  const staticId = document.documentElement.dataset.member;
  const id = staticId || new URLSearchParams(location.search).get("id");
  const idx = staff.findIndex((p) => String(p.id) === id);
  const root = document.getElementById("profile");
  if (!MEMBER_PAGES) { location.replace("index.html#members"); return; }   // 個人頁尚未開放：直接回首頁名冊
  if (!staticId && idx >= 0) { location.replace(memberUrl(id) + location.hash); return; }   // 舊網址 person.html?id=xxx：轉到成員自己的頁面

  if (idx < 0) {
    root.innerHTML = `
      <section class="p-missing">
        <span class="eyebrow">404</span>
        <h1 class="p-name">${esc(T("notFound"))}</h1>
        <a class="btn" href="index.html#members">
          <span class="btn-fill"></span><span class="btn-label">${esc(T("backList"))}</span><span class="btn-arrow">→</span>
        </a>
      </section>`;
    Motion.split(root.querySelector(".p-name"));
    Motion.init();
    return;
  }

  const p = staff[idx];
  /* 作品：data/topics.json 裡 author 有這位成員的主題 */
  const TOPICS = fetch("data/topics.json", { cache: "no-cache" })
    .then((r) => r.json()).then((list) => (Array.isArray(list) ? list : []))
    .catch((e) => { console.error("讀不到 data/topics.json", e); return []; });
  /* 作品分類：data/categories.json，書籤照檔案裡的順序 */
  const CATS = fetch("data/categories.json", { cache: "no-cache" })
    .then((r) => r.json()).then((list) => (Array.isArray(list) ? list : []))
    .catch((e) => { console.error("讀不到 data/categories.json", e); return []; });
  Promise.all([PROFILES, TOPICS, CATS]).then(([all, topics, cats]) => render(all[p.id] || {}, topics, cats));   /* 資訊卡內容：data/profiles.json */

  function render(prof, topics, cats) {
  /* 資訊卡內容來自 data/profiles.json；翻譯的 facts 只填 label、value，圖案和底紋沿用中文那一筆 */
  /* 空白的欄位不顯示：翻譯沒填的 label、value 用中文那一筆，兩個都空的紙條整張拿掉 */
  const blank = (x) => x == null || /^[\s\-—–－_]*$/.test(String(x));   // 空白、或只有 --- 這種佔位符號，都當成沒填
  const baseFacts = prof.facts || [];
  const trFacts = (prof[LANG] && prof[LANG].facts) || [];   /* 以中文紙條為準，同一格有翻譯就用翻譯，沒有就顯示中文 */
  const facts = baseFacts.map((b, i) => {
    const f = trFacts[i] || {};
    return { ...b, label: blank(f.label) ? b.label : f.label, value: blank(f.value) ? b.value : f.value };
  }).filter((f) => !blank(f.label) || !blank(f.value));
  const quote = blank(L(prof, "quote")) ? "" : L(prof, "quote"), bioText = L(prof, "story") || [];
  const story = (Array.isArray(bioText) ? bioText : [bioText]).filter((s) => !blank(s));
  const name = L(prof, "name") || p.name || "", enName = L(prof, "enName") || p.enName || "";   /* 名字、英文名：JSON 裡獨立的欄位，不放在紙條 */
  /* 標題和搜尋結果的內文（meta description）：名字＋英文名、成員的話、作品名、背景故事，整段不截斷
     members/<id>/ 的中文版已經由 tools/build-members.js 寫好，不再改；只有切到英文、日文才換成翻譯。
     資料沒讀到（名字是空的）時也不改，避免把寫好的標題和內文蓋成空白 */
  if (name && (!staticId || LANG !== "zh")) {
    document.title = `${name}｜${site.title || ""}`;
    const works = topics.filter((t) => Array.isArray(t.author) && t.author.includes(p.id)).map((t) => `《${L(t, "title")}》`).join("、");
    const desc = [
      `${name}${enName && enName !== name ? `（${enName}）` : ""}，${site.title || ""} 成員。`,
      quote ? `「${quote}」` : "",
      works ? `作品：${works}。` : "",
      story.join(""),
    ].join("");
    const meta = document.querySelector('meta[name="description"]') || document.head.appendChild(Object.assign(document.createElement("meta"), { name: "description" }));
    meta.content = desc;
  }

  /* 資料紙條右側：底紋（圓點／網格／虛線）＋指定圖案＋對應內文 */
  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4M9 9.5h.01M15 9.5h.01"/>',
    abc: '<path d="M3 18l4-12 4 12M4.4 14h5.2M14 6h4a3 3 0 0 1 0 6h-4zM14 12h4.5a3 3 0 0 1 0 6H14z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
    pen: '<path d="M15.5 4.5l4 4L8 20H4v-4zM13 7l4 4"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.5-3h4l1.5 3"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    ghost: '<path d="M5 20V11a7 7 0 0 1 14 0v9l-2.3-1.6L14.3 20 12 18.4 9.7 20l-2.4-1.6z"/><path d="M9.5 11h.01M14.5 11h.01"/>',
    mugwort: '<path d="M12 2 L13.6 5 L15.4 5.6 L13.8 7.8 L16 9 L13.6 11.4 L15.6 11 L17 8.6 L18 9.6 L21 7.4 L20.2 10.6 L21.4 12.4 L18.6 12.8 L19 14.8 L15.8 15 L12.9 18 L12.6 22 L11.4 22 L11.1 18 L8.2 15 L5 14.8 L5.4 12.8 L2.6 12.4 L3.8 10.6 L3 7.4 L6 9.6 L7 8.6 L8.4 11 L10.4 11.4 L8 9 L10.2 7.8 L8.6 5.6 L10.4 5Z" fill="currentColor"/>',   /* 實心剪影 */
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13.5h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  };
  const svgIcon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.star}</svg>`;
  /* 社群連結：跑馬燈下面的凹槽，依 profiles.json 的 social 順序排列；url 留空的顯示成灰色、不能點 */
  /* 社群圖示：官方標誌（simple-icons，實心）＋品牌色；網站、Email 不是品牌，用線條圖示、主題色 */
  const SOCIAL = {
    instagram: ["Instagram", "#FF0069", '<path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/>'],
    facebook:  ["Facebook", "#0866FF", '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>'],
    x:         ["X", "#000000", '<path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/>'],
    threads:   ["Threads", "#000000", '<path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/>'],
    youtube:   ["YouTube", "#FF0000", '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>'],
    tiktok:    ["TikTok", "#000000", '<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>'],
    twitch:    ["Twitch", "#9146FF", '<path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>'],
    discord:   ["Discord", "#5865F2", '<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>'],
    bluesky:   ["Bluesky", "#1185FE", '<path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"/>'],
    github:    ["GitHub", "#181717", '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>'],
    pixiv:     ["pixiv", "#0096FA", '<path d="M4.94 0A4.953 4.953 0 0 0 0 4.94v14.12A4.953 4.953 0 0 0 4.94 24h14.12A4.953 4.953 0 0 0 24 19.06c-.014 1.355 0-14.12 0-14.12A4.953 4.953 0 0 0 19.06 0Zm1.783 5.465h.904a.37.37 0 0 1 .31.17l.752 1.17a6.172 6.172 0 0 1 10.01 4.834 6.172 6.172 0 0 1-9.394 5.265v2.016a.37.37 0 0 1-.37.367H6.724a.37.37 0 0 1-.37-.367V5.834a.37.37 0 0 1 .37-.37m5.804 2.951a3.222 3.222 0 1 0-.002 6.443 3.222 3.222 0 0 0 .002-6.443"/>'],
    plurk:     ["Plurk", "#FF574D", '<path d="M12.9017 1.9056a10.0652 10.0652 0 00-7.8802 3.707 10.1803 10.1803 0 00-.283.357l.004-.003c.232-.196.473-.345.717-.445l.058-.023c.299-.112.602-.147.9-.088 1.4401.289 2.1901 2.6091 1.6751 5.1832-.515 2.574-2.1 4.4271-3.54 4.139-1.0101-.202-1.6781-1.405-1.8121-2.992v-.005.052c-.003.132-.003.266 0 .4v.073l.002.059c.005.149.013.296.024.443.005.067.012.134.019.2a10.0322 10.0322 0 00.961 3.4431c.06.126.03.276-.078.363l-.277.226a.906.906 0 00-.29.97c0 .006.003.01.006.017a.955.955 0 00.059.142l.05-.039.23-.174a.2612.2612 0 11.316.416l-.245.186-.037.028 1.177 1.4481a.91.91 0 001.275.131l.258-.21a.298.298 0 01.374 0 10.0502 10.0502 0 006.5272 2.181 10.0422 10.0422 0 005.5722-1.855.298.298 0 01.38.025l.163.156a.909.909 0 001.179.059l-.004-.004-.21-.197a.262.262 0 01.358-.382l.225.21 1.26-1.326a.91.91 0 00-.033-1.282l-.263-.25a.297.297 0 01-.054-.36 10.0602 10.0602 0 001.103-6.6712c.301-.278.853-.824 1.0691-1.292.231-.502.29-1.02-.323-.792-.476.177-.842.291-1.286.19-1.417-3.5932-4.8472-6.1932-8.8513-6.4002a9.7102 9.7102 0 00-.473-.014zM2.2645 6.2466a1.228 1.228 0 00-1.082 1.7641 1.23 1.23 0 10.754 2.236c.177-.124.306-.289.395-.47.186.342.46.627.778.823a5.5901 5.5901 0 00.017.6001c.102 1.228.62 2.16 1.401 2.316 1.114.223 2.34-1.21 2.738-3.2.3991-1.99-.181-3.7841-1.295-4.0071-.434-.087-.885.08-1.298.432-.45.383-.854.988-1.14 1.73-.01-.002-.02-.003-.03-.007-.14-.04-.215-.131-.312-.152a1.23 1.23 0 00-.926-2.065zm2.862 1.2441c.054 0 .107.004.16.015.726.143 1.104 1.312.844 2.608-.259 1.2981-1.058 2.2301-1.783 2.0851-.493-.098-.824-.67-.905-1.433.181.07.37.113.56.122.527.024.871-.154 1.14-.513.346-.465.084-1.753-.374-1.92-.356-.13-.567.027-.884.05.16-.298.351-.544.557-.72.219-.185.453-.292.686-.295z"/>'],
    website:   ["Website", "", '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>'],
    email:     ["Email", "", '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>'],
  };
  const socials = (prof.social || []).filter((x) => x && SOCIAL[x.platform] && String(x.url || "").trim());   // 網址留空的平台不顯示；全部都空就整條凹槽不出現
  const socialHtml = socials.length ? `
    <section class="p-social" aria-label="${esc(T("social"))}">
      <div class="p-social-card">${socials.map((x, i) => {
        const [label, color, path] = SOCIAL[x.platform];
        const name = esc((x.label || label) + (x.handle ? " " + x.handle : ""));
        const svg = color
          ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg>`
          : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
        const inner = `<span class="s-tile s-${x.platform}"${color ? ` style="--brand:${color}"` : ""}>${svg}</span>`;
        return x.url
          ? `<a class="s-item fade-up" style="--d:${0.1 + i * 0.05}s" href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${name}" title="${name}">${inner}</a>`
          : `<span class="s-item is-off fade-up" style="--d:${0.1 + i * 0.05}s" aria-label="${name}" title="${name}（${esc(T("soon"))}）">${inner}</span>`;
      }).join("")}</div>
    </section>` : "";

  /* 把內容拆成一個一個字，和指定圖案一起排成均勻格子，各自微移、旋轉（固定亂數，重新整理位置不變） */
  const scatter = (text, icon) => {
    const chars = [...text].filter((c) => c.trim());
    const syms = ICONS[icon] ? null : [...String(icon || "*")].filter((c) => c.trim());   // icon 填鍵盤符號（可填多個，例如 "@#"，會隨機混著用）；舊的圖示名稱照樣能用
    if (!chars.length) return "";
    let h = 0; for (const c of text) h = (h * 31 + c.codePointAt(0)) >>> 0;
    const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296);
    const COLS = 11, ROWS = 2;
    let out = "", n = 0;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const x = ((((c + 0.5 + (r % 2 ? 0.5 : 0) + (rnd() - 0.5) * 0.4) / COLS) % 1) * 100).toFixed(1);   /* 第二排錯開半格；超出右邊的繞回左邊，左右兩端一樣密 */
      const y = ((r + 0.5 + (rnd() - 0.5) * 0.3) / ROWS * 100).toFixed(1);
      const mark = rnd() < 2 / 3;   /* 圖案：字 ＝ 2：1 */
      const rot = Math.round(rnd() * 360);   /* 0～360 度隨機旋轉 */
      out += `<span style="left:${x}%;top:${y}%;--r:${rot}deg;opacity:${(0.65 + rnd() * 0.35).toFixed(2)}"${mark ? ` class="${syms ? "sym" : "mk"}"` : ""}>${mark ? (syms ? esc(syms[Math.floor(rnd() * syms.length)]) : svgIcon(icon)) : esc(chars[n++ % chars.length])}</span>`;
    }
    return out;
  };
  const factHtml = (f, i) => `<div class="fade-up" style="--d:${1 + i * 0.06}s"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`
    + `<span class="f-art pat-${esc(f.pattern || ["dots", "grid", "dash"][i % 3])}" aria-hidden="true">${scatter(String(f.value), f.icon)}</span></div>`;

  /* 作品：每一筆都排成跟首頁主題專區一樣的區塊（左右交錯），上方書籤當過濾標籤
     來源是 data/topics.json：author 有這位成員的主題；每筆的 category 填 data/categories.json 的 id，書籤照那個檔案的順序 */
  const lead = (w) => ([].concat(w.author || [])[0] === p.id ? 0 : 1);   // 自己排第一作者的作品排前面
  const all = (topics || []).filter((t) => t && [].concat(t.author || []).includes(p.id)).sort((a, b) => lead(a) - lead(b));
  all.forEach((w) => { if (w.category && !cats.some((c) => c.id === w.category)) console.warn(`「${w.title}」的 category「${w.category}」不在 data/categories.json 裡，只會出現在「全部」`); });
  const filters = [{ label: T("all"), list: all }, ...cats.map((c) => ({ label: L(c, "name"), list: all.filter((w) => w.category === c.id) })).filter((f) => f.list.length)];   // 沒有作品的分類不顯示書籤
  /* 分類標籤：貼在紙膠帶左邊，一律寫英文名（categories.json 的 en.name） */
  const catTag = (w) => { const c = cats.find((x) => x.id === w.category); const label = c && ((c.en && c.en.name) || c.name); return label ? `<span class="tape-tag">${esc(label)}</span>` : ""; };
  const workBlock = (w, i) => {
    const title = L(w, "title"), text = L(w, "description");
    const desc = Array.isArray(text) ? text : [text || ""];
    return `
    <article class="topic${i % 2 ? " reverse" : ""}">
      <div class="topic-text">
        <div class="topic-head">
          <h3 class="topic-title" data-reveal style="--d:80ms">${esc(title)}</h3>
          <span class="topic-line" data-reveal style="--d:180ms"></span>
        </div>
        ${desc.filter(Boolean).map((d, j) => `<p class="topic-desc" data-reveal style="--d:${240 + j * 80}ms">${esc(d)}</p>`).join("")}
        ${footHtml(w.author || p.id, w.link, 300 + desc.length * 80, false)}
      </div>
      <div class="topic-photo">
        <span class="tape" aria-hidden="true">${catTag(w)}</span>
        <div class="topic-media" data-reveal="clip">
          <div class="media-zoom"><img src="${esc(imgOr(w.image, imageFallback(w.title + i)))}" alt="${esc(title)}"></div>
        </div>
      </div>
    </article>`;
  };
  const listHtml = (list) => list.length ? list.map(workBlock).join("") : `<div class="topic works-empty"><p>${esc(T("empty"))}</p></div>`;

  const seo = root.querySelector(".p-static");   // members/<id>/ 裡給搜尋引擎讀的文字：畫完版面後放回去
  const mq = `<span class="mq-solid">${esc(name)}</span><span class="mq-star">✦</span>`
           + (enName ? `<span class="mq-outline">${esc(enName)}</span><span class="mq-star">✦</span>` : "");   // 頂端紙膠帶跑馬燈：名字 ✦ 英文名 ✦
  root.innerHTML = `
    <section class="p-hero">
      <a class="line-btn back-btn" href="index.html#members">← ${esc(T("back"))}</a>
      <div class="p-photo">
        <div class="p-full-wrap${p.fullBody ? "" : " is-empty"}">
          <div class="p-media p-full" data-reveal="clip">
            ${p.fullBody ? `<img src="${esc(p.fullBody)}" alt="${esc(name)}">` : `<span class="p-full-empty">${esc(T("fullBody"))}</span>`}
          </div>
        </div>
      </div>
      <div class="p-info">
       <div class="p-card">
        ${p.avatar ? `<span class="p-stamp fade-up" style="--d:1.1s" aria-hidden="true"><img src="${esc(p.avatar)}" alt="" draggable="false"><svg class="p-clip" viewBox="0 0 24 64" aria-hidden="true"><path d="M9 20v26a3.5 3.5 0 0 0 7 0V12a6.5 6.5 0 0 0-13 0v36a9 9 0 0 0 18 0V22"/></svg></span>` : ""}
        ${enName ? `<span class="p-watermark" aria-hidden="true">${esc(enName)}</span>` : ""}
        <h1 class="p-name">${esc(name)}</h1>

        <dl class="p-facts">${facts.map(factHtml).join("")}</dl>

        ${quote ? `<p class="p-quote fade-up" style="--d:1.35s">「<mark>${esc(quote)}</mark>」</p>` : ""}

        ${story.some(Boolean) ? `
        <div class="p-story fade-up" style="--d:1.4s">${story.map((b) => `<p>${esc(b)}</p>`).join("")}</div>` : ""}
       </div>
      </div>
    </section>

    <div class="marquee p-marquee" aria-hidden="true"><div class="marquee-track">${mq.repeat(5)}${mq.repeat(5)}</div></div>
    ${socialHtml}
    ${all.length ? `<section class="p-works">
      <div class="tabs" role="tablist" aria-label="${esc(T("works"))}">
        ${filters.map((f, i) => `<button class="tab" role="tab" id="tab-${i}" aria-controls="works" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
          ${esc(f.label)}</button>`).join("")}
      </div>
      <div class="topics" id="works" role="tabpanel" aria-labelledby="tab-0">${listHtml(filters[0].list)}</div>
    </section>` : ""}`;   /* 一件作品都沒有：書籤和作品區整塊不顯示 */
  if (seo) root.appendChild(seo);

  /* 過濾標籤：點書籤或用左右鍵，下方作品淡出、換成該分類再淡入 */
  const tabs = [...root.querySelectorAll(".tab")];
  const box = root.querySelector("#works");
  let current = 0, timer;
  const select = (i, focus) => {
    if (i === current) return;
    tabs[current].setAttribute("aria-selected", "false"); tabs[current].tabIndex = -1;
    tabs[i].setAttribute("aria-selected", "true"); tabs[i].tabIndex = 0;
    if (focus) tabs[i].focus();
    box.setAttribute("aria-labelledby", tabs[i].id);
    current = i;
    box.classList.add("out");
    clearTimeout(timer);
    timer = setTimeout(() => {
      box.classList.add("instant");   // 新內容直接就位，不播往上淡入
      box.innerHTML = listHtml(filters[i].list);
      snapGrid();
      box.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
      void box.offsetHeight;
      box.classList.remove("instant", "out");   // 整塊淡入
    }, Motion.reduce ? 0 : 300);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        select((current + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length, true);
      }
    });
  });

  /* 社群方塊音效：用 Web Audio 現場合成，不用音檔。滑過「咚」一聲輕的木頭聲，按下再一聲高一點的 */
  let ac;
  const tap = (freq, vol) => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.12);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + 0.18);
    } catch (e) {}
  };
  root.querySelectorAll(".s-item").forEach((it, i) => {
    it.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") tap(520 + i * 40, 0.06); });   // 每顆音高差一點點，滑過一排像在敲木琴
    it.addEventListener("pointerdown", () => tap(880, 0.09));
  });

  if (enName) document.getElementById("footer-name").textContent = enName;   // 頁底大字：成員英文名
  Motion.split(root.querySelector(".p-name"), 6);
  snapGrid();
  Motion.init();
  }
})();
