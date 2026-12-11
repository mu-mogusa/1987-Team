/* 首頁：依 data.js 產生橫幅、名冊、主題專區 */
(function () {
  const data = window.SITE_DATA || {};
  const site = data.site || {};

  // 橫幅
  document.title = site.title || document.title;
  document.getElementById("hero-title").textContent = site.title || "";
  document.getElementById("hero-subtitle").textContent = site.subtitle || "";
  if (site.bannerImage) {
    const hero = document.getElementById("hero");
    hero.style.backgroundImage = `linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url("${site.bannerImage}")`;
    hero.classList.add("has-image");
  }

  // 人員名冊
  const roster = document.getElementById("roster");
  roster.innerHTML = (data.staff || []).map((p) => `
    <a class="staff-card" href="person.html?id=${encodeURIComponent(p.id)}">
      <img class="staff-avatar" src="${esc(imgOr(p.avatar, DEFAULT_AVATAR))}" alt="${esc(p.name)}" loading="lazy">
      <span class="staff-role">${esc(p.role)}</span>
      <span class="staff-name">${esc(p.name)}</span>
    </a>`).join("");

  // 名冊左右捲動按鈕
  const step = () => roster.clientWidth * 0.8;
  document.getElementById("roster-prev").onclick = () => roster.scrollBy({ left: -step(), behavior: "smooth" });
  document.getElementById("roster-next").onclick = () => roster.scrollBy({ left: step(), behavior: "smooth" });

  // 主題專區（自動左右交錯）
  document.getElementById("topics").innerHTML = (data.topics || []).map((t, i) => {
    const desc = Array.isArray(t.description) ? t.description : [t.description || ""];
    const btn = t.buttonText
      ? `<a class="topic-btn" href="${esc(t.link || "#")}"${/^https?:/.test(t.link || "") ? ' target="_blank" rel="noopener"' : ""}>${esc(t.buttonText)}</a>`
      : "";
    return `
    <article class="topic ${i % 2 ? "reverse" : ""}">
      <div class="topic-text">
        <h2 class="topic-title">${esc(t.title)}</h2>
        ${desc.map((d) => `<p class="topic-desc">${esc(d)}</p>`).join("")}
        ${btn}
      </div>
      <img class="topic-img" src="${esc(imgOr(t.image, DEFAULT_IMAGE))}" alt="${esc(t.title)}" loading="lazy">
    </article>`;
  }).join("");

  document.getElementById("year").textContent = new Date().getFullYear();
})();
