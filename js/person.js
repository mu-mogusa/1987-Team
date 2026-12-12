/* 成員個人頁：讀取網址 ?id=xxx 並顯示對應成員 */
(function () {
  const data = window.SITE_DATA || {};
  const staff = data.staff || [];
  const site = data.site || {};
  const id = new URLSearchParams(location.search).get("id");
  const idx = staff.findIndex((p) => String(p.id) === id);
  const root = document.getElementById("profile");

  if (idx < 0) {
    root.innerHTML = `
      <section class="p-missing">
        <span class="eyebrow">404</span>
        <h1 class="p-name">找不到這位成員</h1>
        <a class="btn" href="index.html#members" data-magnetic="0.25">
          <span class="btn-fill"></span><span class="btn-label">回到成員列表</span><span class="btn-arrow">→</span>
        </a>
      </section>`;
    Motion.split(root.querySelector(".p-name"));
    Motion.init();
    return;
  }

  const p = staff[idx];
  document.title = `${p.name}｜${site.title || ""}`;
  const bio = Array.isArray(p.bio) ? p.bio : [p.bio || ""];
  const next = staff[(idx + 1) % staff.length];

  root.innerHTML = `
    <section class="p-hero">
      <div class="p-media" data-reveal="clip" data-parallax-box>
        <div class="media-zoom"><img src="${esc(imgOr(p.avatar, avatarFallback(p.name)))}" alt="${esc(p.name)}" data-parallax="0.08"></div>
      </div>
      <div class="p-info">
        <a class="back" href="index.html#members"><span>←</span> 返回成員</a>
        <span class="eyebrow fade-up" style="--d:.5s">${pad2(idx + 1)} — ${esc(p.role)}</span>
        <h1 class="p-name">${esc(p.name)}</h1>
        ${p.summary ? `<p class="p-summary fade-up" style="--d:.9s">${esc(p.summary)}</p>` : ""}
        ${(p.info || []).length ? `<dl class="p-facts">${p.info.map((f, i) =>
          `<div class="fade-up" style="--d:${1 + i * 0.08}s"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>` : ""}
      </div>
    </section>

    <section class="p-bio">
      <span class="eyebrow" data-reveal>About</span>
      <div class="p-bio-text">
        ${bio.map((b, i) => `<p data-reveal style="--d:${i * 100}ms">${esc(b)}</p>`).join("")}
      </div>
    </section>

    ${staff.length > 1 ? `
    <a class="p-next" href="person.html?id=${encodeURIComponent(next.id)}" data-cursor="下一位">
      <span class="eyebrow">Next member</span>
      <span class="p-next-name">${esc(next.name)} <span class="p-next-arrow">→</span></span>
      <span class="p-next-role">${esc(next.role)}</span>
    </a>` : ""}`;

  Motion.split(root.querySelector(".p-name"), 6);
  Motion.init();
})();
