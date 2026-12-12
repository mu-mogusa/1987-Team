/* 首頁：依 data.js 產生主視覺、跑馬燈、成員名冊、主題專區 */
(function () {
  const data = window.SITE_DATA || {};
  const site = data.site || {};
  const staff = data.staff || [];
  const topics = data.topics || [];
  const $ = (id) => document.getElementById(id);

  /* 主視覺 */
  document.title = site.title || document.title;
  $("hero-eyebrow").textContent = site.eyebrow || "";
  $("hero-title").textContent = site.title || "";
  Motion.split($("hero-title"));
  $("hero-subtitle").textContent = site.subtitle || "";
  if (site.bannerImage) {
    const bg = document.querySelector(".hero-bg");
    bg.style.backgroundImage = `linear-gradient(rgba(10,10,11,.35),rgba(10,10,11,.75)),url("${site.bannerImage}")`;
    bg.classList.add("has-image");
  }

  /* 跑馬燈 */
  const unit = `<span class="mq-solid">${esc(site.title)}</span><span class="mq-star">✦</span>`
             + `<span class="mq-outline">${esc(site.title)}</span><span class="mq-star">✦</span>`;
  $("marquee").innerHTML = `<div class="marquee-track">${unit.repeat(4)}${unit.repeat(4)}</div>`;

  /* 成員名冊 */
  $("members-title").textContent = site.membersTitle || "團隊成員";
  $("members-count").textContent = pad2(staff.length);
  const roster = $("roster");
  roster.innerHTML = staff.map((p, i) => `
    <a class="member" href="person.html?id=${encodeURIComponent(p.id)}" data-reveal style="--d:${i * 90}ms" data-cursor="查看">
      <div class="member-card" data-tilt>
        <div class="member-media"><img src="${esc(imgOr(p.avatar, avatarFallback(p.name)))}" alt="${esc(p.name)}" loading="lazy" draggable="false"></div>
        <div class="member-glare"></div>
        <span class="member-arrow">↗</span>
        <div class="member-meta">
          <span class="member-no">${pad2(i + 1)}</span>
          <span class="member-name">${esc(p.name)}</span>
          <span class="member-role">${esc(p.role)}</span>
        </div>
      </div>
    </a>`).join("");

  /* 名冊：箭頭、滑鼠拖曳、進度條 */
  const step = () => (roster.querySelector(".member")?.offsetWidth || 300) + 20;
  $("roster-prev").onclick = () => roster.scrollBy({ left: -step(), behavior: "smooth" });
  $("roster-next").onclick = () => roster.scrollBy({ left: step(), behavior: "smooth" });
  const prog = $("roster-progress");
  const updProg = () => {
    const max = roster.scrollWidth - roster.clientWidth;
    const visible = roster.clientWidth / roster.scrollWidth;
    prog.style.setProperty("--w", `${Math.min(1, visible) * 100}%`);
    prog.style.setProperty("--x", `${max > 0 ? (roster.scrollLeft / max) * (1 - visible) * 100 / visible : 0}%`);
    document.querySelector(".roster-ctrl").classList.toggle("idle", max <= 2);
  };
  roster.addEventListener("scroll", updProg, { passive: true });
  addEventListener("resize", updProg);
  requestAnimationFrame(updProg);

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

  /* 主題專區（自動左右交錯） */
  $("topics-title").textContent = site.topicsTitle || "主題專區";
  $("topics").innerHTML = topics.map((t, i) => {
    const desc = Array.isArray(t.description) ? t.description : [t.description || ""];
    const ext = /^https?:/.test(t.link || "");
    const btn = t.buttonText ? `
      <div data-reveal style="--d:${300 + desc.length * 80}ms">
        <a class="btn" href="${esc(t.link || "#")}" data-magnetic="0.25"${ext ? ' target="_blank" rel="noopener"' : ""}>
          <span class="btn-fill"></span><span class="btn-label">${esc(t.buttonText)}</span><span class="btn-arrow">→</span>
        </a>
      </div>` : "";
    return `
    <article class="topic${i % 2 ? " reverse" : ""}">
      <div class="topic-text">
        <span class="eyebrow" data-reveal>${pad2(i + 1)} / ${pad2(topics.length)}</span>
        <h3 class="topic-title" data-reveal style="--d:80ms">${esc(t.title)}</h3>
        <span class="topic-line" data-reveal style="--d:180ms"></span>
        ${desc.map((d, j) => `<p class="topic-desc" data-reveal style="--d:${240 + j * 80}ms">${esc(d)}</p>`).join("")}
        ${btn}
      </div>
      <div class="topic-media" data-reveal="clip" data-parallax-box>
        <div class="media-zoom"><img src="${esc(imgOr(t.image, imageFallback(t.title + i)))}" alt="${esc(t.title)}" loading="lazy" data-parallax="0.12"></div>
      </div>
    </article>`;
  }).join("");

  Motion.init();
})();
