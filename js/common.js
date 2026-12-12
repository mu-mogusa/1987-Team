/* =========================================================
 *  共用：工具函式、預設圖片、所有動畫（Motion）
 * ========================================================= */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const pad2 = (n) => String(n).padStart(2, "0");
const svgUri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
const hueOf = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 360; return h; };
const imgOr = (src, fallback) => (src && String(src).trim()) ? src : fallback;

/* 成員預設圖：依名字產生漸層 + 名字第一個字 */
function avatarFallback(name) {
  const h = hueOf(name);
  const ch = [...String(name || "?").trim()][0] || "?";
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${h},40%,20%)"/><stop offset="1" stop-color="hsl(${(h + 50) % 360},45%,7%)"/>
    </linearGradient>
    <radialGradient id="r" cx=".25" cy=".15" r=".9">
      <stop offset="0" stop-color="hsl(${h},85%,62%)" stop-opacity=".55"/><stop offset="1" stop-color="hsl(${h},85%,62%)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="300" height="400" fill="url(#g)"/><rect width="300" height="400" fill="url(#r)"/>
  <text x="150" y="250" text-anchor="middle" font-family="Noto Sans TC, Microsoft JhengHei, PingFang TC, sans-serif"
        font-weight="900" font-size="170" fill="#fff" fill-opacity=".92">${esc(ch)}</text>
</svg>`);
}

/* 主題預設圖：柔和的漸層光暈 */
function imageFallback(seed) {
  const h = hueOf(seed);
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
  <defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90"/></filter></defs>
  <rect width="800" height="800" fill="#0e0e10"/>
  <g filter="url(#b)">
    <circle cx="240" cy="280" r="230" fill="hsl(${h},85%,55%)"/>
    <circle cx="560" cy="540" r="260" fill="hsl(${(h + 70) % 360},70%,45%)"/>
    <circle cx="620" cy="190" r="150" fill="hsl(${(h + 180) % 360},75%,60%)" opacity=".7"/>
  </g>
</svg>`);
}

/* =========================================================
 *  Motion：絲滑捲動、進場動畫、視差、游標、磁吸、3D 傾斜、換頁
 * ========================================================= */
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
      ring.classList.toggle("hover", !!t && !label);
      ring.classList.toggle("label", !!label);
      ring.dataset.label = label || "";
    });
    document.addEventListener("mouseleave", () => { mx = my = -100; });
  }

  /* 磁吸按鈕 */
  function magnetic() {
    if (reduce || !fine) return;
    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      const s = parseFloat(el.dataset.magnetic) || 0.3;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * s}px,${(e.clientY - r.top - r.height / 2) * s}px,0)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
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
      setTimeout(() => { location.href = a.href; }, 750);
    });
  }

  function init() {
    document.querySelectorAll("[data-site-title]").forEach((el) => {
      el.textContent = (window.SITE_DATA && SITE_DATA.site && SITE_DATA.site.title) || el.textContent;
    });
    document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
    smooth(); transitions(); hero(); nav(); parallax(); cursor(); magnetic(); tilt();
    setTimeout(reveal, reduce ? 0 : 450);   // 等開場布幕拉開後再開始進場
  }

  return { init, split, onScroll, reduce, get lenis() { return lenis; } };
})();
