/* 首頁：依 data.js 產生主視覺、跑馬燈、成員名冊、主題專區 */
(function () {
  const data = window.SITE_DATA || {};
  const site = data.site || {};
  const staff = data.staff || [];
  const $ = (id) => document.getElementById(id);

  /* 主視覺 */
  document.title = site.title || document.title;
  $("hero-title").textContent = site.title || "";
  Motion.split($("hero-title"));
  $("hero-subtitle").textContent = L(site, "subtitle") || "";
  if (site.bannerImage) {
    const bg = document.querySelector(".hero-bg");
    bg.style.backgroundImage = `linear-gradient(rgba(10,10,11,.35),rgba(10,10,11,.75)),url("${site.bannerImage}")`;
    bg.classList.add("has-image");
  } else {
    starfield(document.querySelector(".hero-bg"));
  }

  /* 星空：用 canvas 畫大小、亮度不一的星星，輕輕閃爍 */
  function starfield(box) {
    const cv = document.createElement("canvas");
    cv.className = "stars";
    box.appendChild(cv);
    const ctx = cv.getContext("2d");
    const tints = ["255,250,240", "255,250,240", "255,250,240", "236,200,150", "200,212,235"];   // 暖白、古銅、淡藍
    let stars = [], w = 0, h = 0;

    const build = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = box.clientWidth; h = box.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round(w * h / 2200) }, () => {
        const big = Math.random() < 0.04;
        return {
          x: Math.random() * w, y: Math.random() * h,
          r: big ? 1.3 + Math.random() * 1.1 : 0.3 + Math.random() * 0.9,
          a: 0.35 + Math.random() * 0.65,
          s: 0.4 + Math.random() * 1.6,          // 閃爍速度
          p: Math.random() * Math.PI * 2,        // 閃爍相位
          c: tints[(Math.random() * tints.length) | 0],
          big
        };
      });
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const tw = Motion.reduce ? 1 : 0.65 + 0.35 * Math.sin(t / 1000 * s.s + s.p);
        const a = s.a * tw;
        ctx.fillStyle = `rgba(${s.c},${a})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.big) {                              // 亮星加一圈光暈和十字光芒
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
          g.addColorStop(0, `rgba(${s.c},${a * 0.35})`); g.addColorStop(1, `rgba(${s.c},0)`);
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `rgba(${s.c},${a * 0.4})`; ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 7, s.y); ctx.lineTo(s.x + s.r * 7, s.y);
          ctx.moveTo(s.x, s.y - s.r * 7); ctx.lineTo(s.x, s.y + s.r * 7);
          ctx.stroke();
        }
      }
    };

    build(); draw(0);
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); draw(performance.now()); }, 150); });
    if (Motion.reduce) return;
    const loop = (t) => {
      if (window.scrollY < innerHeight * 1.2) draw(t);   // 捲離主視覺就暫停，省效能
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* 跑馬燈 */
  const unit = `<span class="mq-solid">${esc(site.title)}</span><span class="mq-star">✦</span>`
             + `<span class="mq-outline">${esc(site.title)}</span><span class="mq-star">✦</span>`;
  $("marquee").innerHTML = `<div class="marquee-track">${unit.repeat(4)}${unit.repeat(4)}</div>`;

  /* 成員名冊 */
  // 名字、英文名：取自 data/profiles.json（等 PROFILES 讀完才排）
  const roster = $("roster");
  const renderRoster = () => { roster.innerHTML = staff.map((p, i) => `
    <${MEMBER_PAGES ? `a href="person.html?id=${encodeURIComponent(p.id)}"` : "div"} class="member" data-reveal style="--d:${i * 90}ms">
      <div class="member-card" data-tilt>
        <div class="member-media"><img src="${esc(imgOr(p.avatar, avatarFallback(p.name)))}" alt="${esc(p.name)}" loading="lazy" draggable="false"></div>
        <div class="member-glare"></div>
        <div class="member-meta">
          <span class="member-name">${esc(L(p, "name"))}</span>
          <span class="member-en">${esc(p.enName || "")}</span>
        </div>
      </div>
    </${MEMBER_PAGES ? "a" : "div"}>`).join(""); requestAnimationFrame(updCtrl); };

  /* 名冊：箭頭、滑鼠拖曳 */
  const step = () => (roster.querySelector(".member")?.offsetWidth || 300) + 34;   // 34 = 卡片間距
  $("roster-prev").onclick = () => roster.scrollBy({ left: -step(), behavior: "smooth" });
  $("roster-next").onclick = () => roster.scrollBy({ left: step(), behavior: "smooth" });
  const updCtrl = () => {   // 捲到最左 / 最右時，隱藏那一側的箭頭
    const max = roster.scrollWidth - roster.clientWidth;
    $("roster-prev").classList.toggle("off", roster.scrollLeft <= 2);
    $("roster-next").classList.toggle("off", roster.scrollLeft >= max - 2);
  };
  roster.addEventListener("scroll", updCtrl, { passive: true });
  addEventListener("resize", updCtrl);
  requestAnimationFrame(updCtrl);

  let drag = null, moved = false;
  roster.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    drag = { x: e.clientX, left: roster.scrollLeft }; moved = false;
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) { moved = true; roster.classList.add("dragging"); }
    if (moved) roster.scrollLeft = drag.left - dx;
  });
  addEventListener("pointerup", () => { drag = null; roster.classList.remove("dragging"); });
  roster.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);

  /* 主題專區：讀取 data/topics.json，有幾筆就依序往下排幾個區塊（自動左右交錯） */
  const renderTopics = (topics, cats) => {
  /* 分類標籤：跟個人頁一樣貼在紙膠帶左邊，一律寫英文名（categories.json 的 en.name） */
  const catTag = (t) => { const c = cats.find((x) => x.id === t.category); const label = c && ((c.en && c.en.name) || c.name); return label ? `<span class="tape-tag">${esc(label)}</span>` : ""; };
  $("topics").innerHTML = topics.map((t, i) => {
    const title = L(t, "title"), text = L(t, "description");
    const desc = Array.isArray(text) ? text : [text || ""];
    const btn = footHtml(t.author, t.link, 300 + desc.length * 80);
    return `
    <article class="topic${i % 2 ? " reverse" : ""}">
      <div class="topic-text">
        <div class="topic-head">
          <h3 class="topic-title" data-reveal style="--d:80ms">${esc(title)}</h3>
          <span class="topic-line" data-reveal style="--d:180ms"></span>
        </div>
        ${desc.map((d, j) => `<p class="topic-desc" data-reveal style="--d:${240 + j * 80}ms">${esc(d)}</p>`).join("")}
        ${btn}
      </div>
      <div class="topic-photo">
        <span class="tape" aria-hidden="true">${catTag(t)}</span>
        <div class="topic-media" data-reveal="clip">
          <div class="media-zoom"><img src="${esc(imgOr(t.image, imageFallback(t.title + i)))}" alt="${esc(title)}" loading="lazy"></div>
        </div>
      </div>
    </article>`;
  }).join("");
  };

  /* 分類在 data/categories.json 標 "home": false 的作品（例如角色卡）只放個人頁，不上首頁 */
  const CATS = fetch("data/categories.json", { cache: "no-cache" })
    .then((r) => r.json()).then((list) => (Array.isArray(list) ? list : []))
    .catch(() => []);
  PROFILES.then(renderRoster)
    .then(() => Promise.all([fetch("data/topics.json", { cache: "no-cache" }).then((r) => r.json()), CATS]))
    .then(([list, cats]) => {
      const hide = cats.filter((c) => c.home === false).map((c) => c.id);
      renderTopics((Array.isArray(list) ? list : []).filter((t) => !hide.includes(t.category)), cats);
    })
    .catch((e) => console.error("讀不到 data/topics.json（格式錯誤，或直接用檔案開啟而不是透過網址）", e))
    .finally(() => { snapGrid(); Motion.init(); });
})();
