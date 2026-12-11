/* 個人介紹頁：讀取網址 ?id=xxx 並顯示對應人物 */
(function () {
  const data = window.SITE_DATA || {};
  const staff = data.staff || [];
  const id = new URLSearchParams(location.search).get("id");
  const idx = staff.findIndex((p) => String(p.id) === id);
  const root = document.getElementById("profile");

  if (idx < 0) {
    root.innerHTML = `<div class="profile-missing"><h1>查無此人</h1><p>這份病歷似乎被銷毀了。</p></div>`;
    return;
  }

  const p = staff[idx];
  document.title = `${p.name}｜${(data.site && data.site.title) || ""}`;
  const bio = Array.isArray(p.bio) ? p.bio : [p.bio || ""];
  const prev = staff[(idx - 1 + staff.length) % staff.length];
  const next = staff[(idx + 1) % staff.length];

  root.innerHTML = `
    <div class="profile-card">
      <img class="profile-avatar" src="${esc(imgOr(p.avatar, DEFAULT_AVATAR))}" alt="${esc(p.name)}">
      <div class="profile-head">
        <span class="staff-role">${esc(p.role)}</span>
        <h1 class="profile-name">${esc(p.name)}</h1>
        ${p.summary ? `<p class="profile-summary">${esc(p.summary)}</p>` : ""}
        ${(p.info || []).length ? `<dl class="profile-info">${p.info.map((f) =>
          `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>` : ""}
      </div>
    </div>
    <section class="profile-bio">
      <h2 class="topic-title">個人介紹</h2>
      ${bio.map((b) => `<p>${esc(b)}</p>`).join("")}
    </section>
    ${staff.length > 1 ? `
    <nav class="profile-nav">
      <a href="person.html?id=${encodeURIComponent(prev.id)}">← ${esc(prev.name)}</a>
      <a href="person.html?id=${encodeURIComponent(next.id)}">${esc(next.name)} →</a>
    </nav>` : ""}`;
})();
