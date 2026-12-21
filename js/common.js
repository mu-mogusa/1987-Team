/* =========================================================
 *  共用：工具函式、預設圖片、所有動畫（Motion）
 * ========================================================= */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const pad2 = (n) => String(n).padStart(2, "0");
const svgUri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
const hueOf = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 360; return h; };
/* 預設圖色系跟著標題：深藍 或 金黃 */
const PALETTE = {
  navy: { light: "hsl(214,28%,86%)", mid: "hsl(214,26%,66%)", soft: "hsl(214,30%,91%)" },   // 墨藍
  gold: { light: "hsl(32,45%,85%)",  mid: "hsl(32,42%,62%)",  soft: "hsl(36,50%,91%)" }    // 古銅
};
const INK = "#1f3a5f";   // 墨藍
const tone = (s) => hueOf(s) % 2 ? "navy" : "gold";
const imgOr = (src, fallback) => (src && String(src).trim()) ? src : fallback;
/* 成員個人頁是否開放：正式版看 data.js 的 site.memberPages（true 開放 / false 鎖住）；本機測試一律開放 */
const IS_LOCAL = ["localhost", "127.0.0.1", ""].includes(location.hostname);   // 本機測試環境
const MEMBER_PAGES = IS_LOCAL || !!(window.SITE_DATA && SITE_DATA.site && SITE_DATA.site.memberPages);   // 本機永遠開放，正式版看設定
const memberUrl = (id) => `members/${encodeURIComponent(id)}/`;   // 成員個人頁網址（tools/build-members.js 產生的靜態頁）

/* ===== 多語言：中文（預設）/ English / 日本語，選擇記在 localStorage "lang" ===== */
const LANGS = {
  zh: { html: "zh-Hant", short: "中", name: "中文", ui: {
    top: "回到頂部 ↑", home: "回到首頁", back: "返回成員", notFound: "找不到這位成員", backList: "回到成員列表",
    theme: "切換深色 / 淺色", prev: "上一位", next: "下一位", lang: "切換語言", profile: "成員介紹", viewMore: "前往查看", name: "姓名", nickname: "綽號", basics: "基本資料", story: "背景故事", fullBody: "全身照準備中", works: "作品", all: "全部", empty: "作品整理中，敬請期待", social: "社群連結", soon: "尚未開放" } },
  en: { html: "en", short: "EN", name: "English", ui: {
    top: "Back to top ↑", home: "Home", back: "Back to members", notFound: "Member not found", backList: "Back to members",
    theme: "Toggle dark / light", prev: "Previous", next: "Next", lang: "Change language", profile: "Member", viewMore: "View more", name: "Name", nickname: "Nickname", basics: "Profile", story: "Backstory", fullBody: "Full-body portrait coming soon", works: "Works", all: "All", empty: "Works coming soon", social: "Social links", soon: "Coming soon" } },
  ja: { html: "ja", short: "日", name: "日本語", ui: {
    top: "トップへ戻る ↑", home: "ホームへ", back: "メンバー一覧へ", notFound: "メンバーが見つかりません", backList: "メンバー一覧へ戻る",
    theme: "ダーク / ライト切替", prev: "前へ", next: "次へ", lang: "言語を切り替える", profile: "メンバー紹介", viewMore: "詳しく見る", name: "名前", nickname: "ニックネーム", basics: "プロフィール", story: "ストーリー", fullBody: "全身イラスト準備中", works: "作品", all: "すべて", empty: "作品は準備中です", social: "SNS リンク", soon: "準備中" } }
};
const LANG = (() => { try { const l = localStorage.getItem("lang"); return LANGS[l] ? l : "zh"; } catch (e) { return "zh"; } })();
document.documentElement.lang = LANGS[LANG].html;
const T = (k) => LANGS[LANG].ui[k] ?? LANGS.zh.ui[k];                                    // 介面文字
const L = (o, k) => (o && o[LANG] && o[LANG][k] != null) ? o[LANG][k] : (o ? o[k] : "");   // data.js 的翻譯，沒填就用中文
/* 成員的名字、英文名統一讀 data/profiles.json，讀到後寫回 SITE_DATA.staff（首頁名冊、作者標籤、個人頁都用同一份） */
/* members/<id>/ 個人頁已經把資料寫在頁面裡（window.PROFILES_DATA，tools/build-members.js 產生），不用再讀檔；其他頁面照常讀 JSON */
const PROFILES = (window.PROFILES_DATA ? Promise.resolve(window.PROFILES_DATA) : fetch("data/profiles.json", { cache: "no-cache" })
  .then((r) => r.json())
  .catch(() => fetch("data/profiles.json").then((r) => r.json())))   // 第一次沒讀到就再試一次（搜尋引擎執行 JS 時偶爾會讀取失敗）
  .catch((e) => { console.error("讀不到 data/profiles.json", e); return {}; })
  .then((all) => {
    (SITE_DATA.staff || []).forEach((p) => {
      const pr = all[p.id];
      if (!pr) return;
      if (pr.name) p.name = pr.name;
      if (pr.enName) p.enName = pr.enName;
      if (pr.credit) p.credit = pr.credit;
      if (pr.avatar) p.avatar = pr.avatar;       // 用機器人換過的頭像、全身照，蓋掉 data.js 的預設圖
      if (pr.fullBody) p.fullBody = pr.fullBody;
      ["en", "ja"].forEach((l) => ["name", "credit"].forEach((k) => { if (pr[l] && pr[l][k]) (p[l] = p[l] || {})[k] = pr[l][k]; }));
    });
    return all;
  });
/* 作品底部一列：作者標籤（左）＋「前往查看 →」（右）。author 可填成員 id 或名字，多位用陣列 */
const footHtml = (author, link, d, linkable = true) => {
  const ids = [].concat(author || []).filter(Boolean);
  const tags = ids.map((a) => {
    const m = (SITE_DATA.staff || []).find((x) => x.id === a);
    const name = m ? (L(m, "credit") || L(m, "name")) : a;
    return MEMBER_PAGES && m && linkable
      ? `<a class="author-tag" href="${memberUrl(m.id)}">${esc(name)}</a>`
      : `<span class="author-tag">${esc(name)}</span>`;
  }).join('<span class="author-sep">、</span>');
  const ext = /^https?:/.test(link || "");
  const btn = link ? `<a class="btn" href="${esc(link)}"${ext ? ' target="_blank" rel="noopener"' : ""}><span class="btn-fill"></span><span class="btn-label">${esc(T("viewMore"))}</span><span class="btn-arrow">→</span></a>` : "";
  return (tags || btn) ? `<div class="topic-foot" data-reveal style="--d:${d}ms">${tags ? `<div class="authors">${tags}</div>` : "<span></span>"}${btn}</div>` : "";
};

/* 成員預設圖：依名字產生粉彩紙 + 手寫風的名字第一個字 */
function avatarFallback(name) {
  const c = PALETTE[tone(name)];
  const ch = [...String(name || "?").trim()][0] || "?";
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c.light}"/><stop offset="1" stop-color="${c.mid}"/>
    </linearGradient>
    <radialGradient id="r" cx=".25" cy=".15" r=".9">
      <stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="300" height="400" fill="url(#g)"/><rect width="300" height="400" fill="url(#r)"/>
  <rect x="58" y="108" width="184" height="184" rx="14" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round"/>
  <text x="150" y="252" text-anchor="middle" font-family="Noto Serif TC, PMingLiU, serif"
        font-weight="700" font-size="150" fill="${INK}" fill-opacity=".9">${esc(ch)}</text>
</svg>`);
}

/* 主題預設圖：方格紙上的粉彩色塊 */
function imageFallback(seed) {
  const t = tone(seed), c = PALETTE[t], o = PALETTE[t === "navy" ? "gold" : "navy"];
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
  <defs>
    <filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="${INK}" stroke-opacity=".08" stroke-width="2"/></pattern>
  </defs>
  <rect width="800" height="800" fill="#f6f1e6"/>
  <g filter="url(#b)">
    <circle cx="260" cy="300" r="210" fill="${c.mid}"/>
    <circle cx="560" cy="540" r="240" fill="${o.light}"/>
    <circle cx="620" cy="200" r="140" fill="${c.soft}"/>
  </g>
  <rect width="800" height="800" fill="url(#grid)"/>
</svg>`);
}

/* =========================================================
 *  Motion：絲滑捲動、進場動畫、視差、游標、3D 傾斜、換頁
 * ========================================================= */
/* 主題／作品區的文字對齊背景的點與方格（26px 一格）：把文字欄微調到最近的格線上 */
const GRID = 26;
const snapGrid = () => document.querySelectorAll(".topic-text").forEach((el) => {
  const first = el.firstElementChild;
  if (!first) return;
  const snap = (v) => { const d = ((v % GRID) + GRID) % GRID; return d < GRID / 2 ? -d : GRID - d; };
  el.style.translate = `${snap(first.offsetLeft)}px ${snap(first.offsetTop)}px`;   // offsetLeft/Top 不受 translate 影響，重複呼叫也不會越移越多
});
addEventListener("resize", () => { clearTimeout(snapGrid.t); snapGrid.t = setTimeout(snapGrid, 120); });
if (document.fonts) document.fonts.ready.then(() => snapGrid());

const Motion = (() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const scrollFns = [];
  let lenis = null;

  const onScroll = (fn) => scrollFns.push(fn);
  const emit = () => { const y = window.scrollY; scrollFns.forEach((f) => f(y)); };

  /* 文字拆字，逐字浮現 */
  function split(el, base = 0) {
    if (!el) return;
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = [...text].map((c, i) =>
      `<span class="char" aria-hidden="true"><span style="--i:${i + base}">${c === " " ? "&nbsp;" : esc(c)}</span></span>`
    ).join("");
  }

  /* 絲滑捲動（Lenis） */
  function smooth() {
    if (!reduce && window.Lenis) {
      lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on("scroll", emit);
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    } else {
      addEventListener("scroll", emit, { passive: true });
    }
    // 站內錨點連結平滑捲動
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (id === "#") { e.preventDefault(); return; }
      const t = id === "#top" ? 0 : document.querySelector(id);
      if (t === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.6 });
      else if (t === 0) scrollTo({ top: 0, behavior: "smooth" });
      else t.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* 進場：捲到才出現 */
  function reveal() {
    let els = [...document.querySelectorAll("[data-reveal]:not(.in)")];
    if (reduce) { els.forEach((e) => e.classList.add("in")); return; }
    const check = () => {
      if (!els.length) return;
      const limit = innerHeight * 0.92;
      els = els.filter((el) => {
        if (el.getBoundingClientRect().top < limit) { el.classList.add("in"); return false; }
        return true;
      });
    };
    onScroll(check);
    addEventListener("resize", check);
    addEventListener("scroll", check, { passive: true });
    check();
  }

  /* 圖片視差 */
  function parallax() {
    const els = [...document.querySelectorAll("[data-parallax]")];
    if (reduce || !els.length) return;
    const upd = () => {
      const vh = innerHeight;
      els.forEach((el) => {
        const box = el.closest("[data-parallax-box]") || el.parentElement;
        const r = box.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
        el.style.transform = `translate3d(0,${(-off).toFixed(1)}px,0) scale(1.18)`;
      });
    };
    onScroll(upd); addEventListener("resize", upd); upd();
  }

  /* 主視覺：捲動時文字上移淡出、滑鼠光暈 */
  function hero() {
    const h = document.querySelector(".hero");
    if (!h) return;
    const inner = h.querySelector(".hero-inner");
    const bg = h.querySelector(".hero-bg");
    if (!reduce) onScroll((y) => {
      const vh = innerHeight;
      if (y > vh * 1.2) return;
      inner.style.transform = `translate3d(0,${y * 0.35}px,0)`;
      inner.style.opacity = Math.max(0, 1 - y / (vh * 0.75));
      bg.style.transform = `translate3d(0,${y * 0.2}px,0) scale(${1 + y / vh * 0.08})`;
    });
    if (fine) h.addEventListener("mousemove", (e) => {
      const r = h.getBoundingClientRect();
      h.style.setProperty("--mx", `${e.clientX - r.left}px`);
      h.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  /* 導覽列：往下捲隱藏、往上捲出現 */
  function nav() {
    const n = document.querySelector(".nav");
    if (!n) return;
    let last = 0;
    onScroll((y) => {
      n.classList.toggle("hide", y > last && y > 120);
      n.classList.toggle("solid", y > 40);
      last = y;
    });
  }

  /* 自訂游標 */
  function cursor() {
    if (reduce || !fine) return;
    const dot = Object.assign(document.createElement("div"), { className: "cursor-dot" });
    // 白色簡約羽毛：筆管末端在左上角 (2,2) 當點擊位置，羽毛是直的、兩側接近對稱，主軸往右偏 28°（對齊一般滑鼠箭頭尾巴的方向）
    // 只有輪廓（兩側斜裂）、根部細絨和一小段筆管，羽片中間不畫梗
    dot.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><g transform="translate(2 2) rotate(152) scale(0.9) translate(-0.00 -36.00)">

        <path class="down" d="M0.00,27.90 Q-2.25,28.50 -1.65,30.15 M0.00,29.40 Q-1.95,29.92 -1.95,31.35 M0.00,30.90 Q-1.50,31.30 -1.80,32.40 M0.00,28.50 Q2.10,29.06 1.68,30.60 M0.00,30.00 Q1.72,30.46 1.84,31.73 M0.00,31.50 Q1.35,31.86 1.71,32.85"/>

        <path class="quill" d="M0.00,29.10 0.00,30.25 0.00,31.40 0.00,32.55 0.00,33.70 0.00,34.85 0.00,36.00"/>

        <path class="vane" d="M0.00,0.00 -0.09,0.25 -0.19,0.50 -0.28,0.75 -0.38,1.00 -0.47,1.25 -0.57,1.50 -0.67,1.75 -0.76,2.00 -0.86,2.25 -0.95,2.50 -1.04,2.75 -1.13,3.00 -1.22,3.25 -1.31,3.50 -1.40,3.75 -1.49,4.00 -1.57,4.25 -1.66,4.50 -1.74,4.75 -1.82,5.00 -1.90,5.25 -1.98,5.50 -2.06,5.75 -2.13,6.00 -2.21,6.25 -2.28,6.50 -2.35,6.75 -2.42,7.00 -2.49,7.25 -2.56,7.50 -2.63,7.75 -2.69,8.00 -2.76,8.25 -2.82,8.50 -2.88,8.75 -2.94,9.00 -2.99,9.25 -3.05,9.50 -3.10,9.75 -3.15,10.00 -3.20,10.25 -3.25,10.50 -3.30,10.75 -3.35,11.00 -3.39,11.25 -3.43,11.50 -3.47,11.75 -3.51,12.00 -3.55,12.25 -3.58,12.50 -3.59,12.75 -3.57,13.00 -3.56,13.25 -3.54,13.50 -3.52,13.75 -3.49,14.00 -3.47,14.25 -3.44,14.50 -3.41,14.75 -3.37,14.88 -1.56,17.70 -3.83,15.00 -3.83,15.00 -3.37,14.88 -1.56,17.70 -3.83,15.00 -3.85,15.25 -3.86,15.50 -3.87,15.75 -3.88,16.00 -3.89,16.25 -3.90,16.50 -3.90,16.75 -3.90,17.00 -3.90,17.25 -3.90,17.50 -3.89,17.75 -3.88,18.00 -3.88,18.25 -3.86,18.50 -3.85,18.75 -3.83,19.00 -3.82,19.25 -3.80,19.50 -3.77,19.75 -3.75,20.00 -3.72,20.25 -3.69,20.50 -3.66,20.75 -3.63,21.00 -3.59,21.25 -3.55,21.50 -3.51,21.75 -3.47,22.00 -3.42,22.25 -3.37,22.50 -3.32,22.75 -3.26,23.00 -3.21,23.25 -3.15,23.50 -3.08,23.75 -3.02,24.00 -2.95,24.25 -2.88,24.50 -2.80,24.75 -2.72,25.00 -2.64,25.25 -2.55,25.50 -2.47,25.75 -2.37,26.00 -2.28,26.25 -2.18,26.50 -2.07,26.75 -1.96,27.00 -1.85,27.25 -1.73,27.50 -1.60,27.75 -1.47,28.00 -1.34,28.25 -1.19,28.50 -1.04,28.75 -0.88,29.00 -0.70,29.25 -0.51,29.50 -0.30,29.75 0.00,30.00 0.00,30.00 0.28,29.75 0.49,29.50 0.67,29.25 0.83,29.00 0.99,28.75 1.13,28.50 1.27,28.25 1.40,28.00 1.52,27.75 1.64,27.50 1.75,27.25 1.86,27.00 1.96,26.75 2.06,26.50 2.16,26.25 2.25,26.00 2.34,25.75 2.42,25.50 2.50,25.25 2.58,25.00 2.66,24.75 2.73,24.50 2.80,24.25 2.86,24.00 2.93,23.75 2.99,23.50 3.04,23.25 3.10,23.00 3.15,22.75 3.20,22.50 3.24,22.25 3.29,22.00 3.33,21.75 3.37,21.50 3.41,21.25 3.44,21.00 3.47,20.75 3.50,20.50 3.53,20.25 3.56,20.00 3.58,19.75 3.60,19.50 3.62,19.25 3.62,19.20 1.70,21.30 3.20,19.08 3.24,19.00 3.30,18.75 3.35,18.50 3.41,18.25 3.46,18.00 3.52,17.75 3.57,17.50 3.62,17.25 3.66,17.00 3.70,16.75 3.70,16.50 3.69,16.25 3.68,16.00 3.68,15.75 3.66,15.50 3.65,15.25 3.64,15.00 3.62,14.75 3.60,14.50 3.58,14.25 3.56,14.00 3.54,13.75 3.51,13.50 3.49,13.25 3.46,13.00 3.43,12.75 3.40,12.50 3.36,12.25 3.33,12.00 3.29,11.75 3.25,11.50 3.22,11.25 3.17,11.00 3.14,10.80 1.57,13.20 2.74,10.68 2.76,10.75 2.76,10.50 2.76,10.25 2.75,10.00 2.74,9.75 2.73,9.50 2.72,9.25 2.70,9.00 2.68,8.75 2.66,8.50 2.61,8.25 2.55,8.00 2.49,7.75 2.43,7.50 2.37,7.25 2.30,7.00 2.23,6.75 2.17,6.50 2.10,6.25 2.02,6.00 1.95,5.75 1.88,5.50 1.80,5.25 1.73,5.00 1.65,4.75 1.57,4.50 1.49,4.25 1.41,4.00 1.33,3.75 1.24,3.50 1.16,3.25 1.07,3.00 0.99,2.75 0.90,2.50 0.81,2.25 0.72,2.00 0.63,1.75 0.54,1.50 0.45,1.25 0.36,1.00 0.27,0.75 0.18,0.50 0.09,0.25 0.00,0.00Z"/>

      </g></svg>`;
    const ring = Object.assign(document.createElement("div"), { className: "cursor-ring" });
    document.body.append(dot, ring);
    root.classList.add("has-cursor");
    let mx = -100, my = -100, rx = mx, ry = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("a, button, [data-cursor]");
      const label = t && t.dataset.cursor;
      dot.classList.toggle("hover", !!t);
      ring.classList.toggle("label", !!label);
      ring.dataset.label = label || "";
    });
    addEventListener("mousedown", () => dot.classList.add("down"));
    addEventListener("mouseup", () => dot.classList.remove("down"));
    document.addEventListener("mouseleave", () => { mx = my = -100; dot.style.transform = "translate3d(-100px,-100px,0)"; });
  }

  /* 卡片 3D 傾斜 + 反光 */
  function tilt() {
    if (reduce || !fine) return;
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = `rotateY(${(px - 0.5) * 10}deg) rotateX(${(0.5 - py) * 10}deg) translateZ(0)`;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* 換頁轉場 */
  function transitions() {
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("loaded")));
    setTimeout(() => { root.style.background = ""; }, 1500);   // 布幕收走後，拿掉開場時暫塗的底色
    addEventListener("pageshow", (e) => { if (e.persisted) root.classList.remove("leaving"); });
    if (reduce) return;
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      e.preventDefault();
      root.classList.add("leaving");
      try { sessionStorage.setItem("nav", "1"); } catch (err) {}
      setTimeout(() => { location.href = a.href; }, 750);
    });
  }

  /* 深色 / 淺色切換（預設淺色，記住選擇） */
  function theme() {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dark = root.dataset.theme !== "dark";
        if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
        try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
      });
    });
  }

  /* 語言選單：按下展開，選了就帶布幕轉場重新載入 */
  function language() {
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = T(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", T(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-lang]").forEach((box) => {
      const btn = box.querySelector(".lang-btn");
      box.querySelector("[data-lang-cur]").textContent = LANGS[LANG].short;
      box.querySelectorAll("[data-set-lang]").forEach((b) => {
        const on = b.dataset.setLang === LANG;
        b.classList.toggle("on", on);
        b.setAttribute("aria-checked", on);
        b.addEventListener("click", () => {
          if (on) return close();
          try { localStorage.setItem("lang", b.dataset.setLang); } catch (e) {}
          close();
          if (reduce) return location.reload();
          root.classList.add("leaving");
          try { sessionStorage.setItem("nav", "1"); } catch (err) {}
          setTimeout(() => location.reload(), 750);
        });
      });
      const close = () => { box.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = !box.classList.contains("open");
        box.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
      });
      document.addEventListener("click", (e) => { if (!box.contains(e.target)) close(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    });
  }

  function init() {
    language();
    document.querySelectorAll("[data-site-title]").forEach((el) => {
      el.textContent = (window.SITE_DATA && SITE_DATA.site && SITE_DATA.site.title) || el.textContent;
    });
    document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
    theme(); smooth(); transitions(); hero(); nav(); parallax(); cursor(); tilt();
    setTimeout(reveal, reduce ? 0 : 450);   // 等開場布幕拉開後再開始進場
  }

  return { init, split, onScroll, reduce, get lenis() { return lenis; } };
})();
