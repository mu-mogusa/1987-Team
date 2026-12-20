/* 產生成員靜態頁：member-<id>.html（一位成員一頁）和 sitemap.xml
 *
 * 為什麼要這樣：個人頁的內容是 JS 讀 JSON 之後才畫出來的，Google 不一定會執行 JS。
 * 這支腳本把名字、標題、搜尋結果的內文（meta description）、背景故事直接寫進 HTML，
 * 頁面打開後還是由 js/person.js 照原本的樣子畫出來，看起來不會變。
 *
 * 用法：node tools/build-members.js
 * GitHub 上 data/ 或 js/data.js、person.html 有變動時，.github/workflows/build-members.yml 會自動執行，
 * 所以 Discord 機器人改了資料也會跟著更新，不用手動跑。
 * 版型來自 person.html：要改個人頁的 <head> 或結構，改 person.html，不要直接改 member-*.html。
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://mu-mogusa.github.io/1987-Team/";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const blank = (x) => x == null || /^[\s\-—–－_]*$/.test(String(x));

/* js/data.js 是給瀏覽器用的 window.SITE_DATA，用 vm 跑一次拿出來 */
const sandbox = { window: {} };
vm.runInNewContext(read("js/data.js"), sandbox);
const data = sandbox.window.SITE_DATA || {};
const site = data.site || {};
const staff = data.staff || [];
const profiles = JSON.parse(read("data/profiles.json"));
const topics = JSON.parse(read("data/topics.json"));
const template = read("person.html");

/* 確定版型裡有要替換的地方，沒有就停下來，避免產生壞掉的頁面 */
const MARKS = ['<html lang="zh-Hant">', "<title>成員介紹</title>", '<meta name="description" content="1987 Team 成員介紹">', '<main id="profile"></main>'];
MARKS.forEach((m) => { if (!template.includes(m)) throw new Error(`person.html 裡找不到「${m}」，請檢查版型`); });

const out = [];
for (const p of staff) {
  const id = String(p.id || "");
  if (!/^[a-z0-9_-]+$/i.test(id)) { console.warn(`略過 id「${id}」：只能用英數字、- 和 _`); continue; }
  const prof = profiles[id] || {};
  const name = prof.name || p.name || id;
  const enName = prof.enName || p.enName || "";
  const quote = blank(prof.quote) ? "" : prof.quote;
  const story = [].concat(prof.story || []).filter((s) => !blank(s));
  const works = topics.filter((t) => Array.isArray(t.author) && t.author.includes(id));
  const title = `${name}｜${site.title || "1987 Team"}`;
  const url = `${SITE_URL}member-${id}.html`;

  /* 內文的組法跟 js/person.js 一樣：名字＋英文名、成員的話、作品名、背景故事 */
  const desc = [
    `${name}${enName && enName !== name ? `（${enName}）` : ""}，${site.title || "1987 Team"} 成員。`,
    quote ? `「${quote}」` : "",
    works.length ? `作品：${works.map((w) => `《${w.title}》`).join("、")}。` : "",
    story.join(""),
  ].join("");

  /* 給搜尋引擎讀的內容：頁面打開後 js/person.js 會整個換成正式的版面 */
  const body = [
    `<article class="p-static">`,
    `      <h1>${esc(name)}</h1>`,
    enName && enName !== name ? `      <p>${esc(enName)}</p>` : "",
    quote ? `      <blockquote>${esc(quote)}</blockquote>` : "",
    ...story.map((s) => `      <p>${esc(s)}</p>`),
    works.length ? `      <ul>${works.map((w) => `<li>${esc(w.title)}</li>`).join("")}</ul>` : "",
    `    </article>`,
  ].filter(Boolean).join("\n");

  const html = template
    .replace('<html lang="zh-Hant">', `<!-- 這個檔案是 tools/build-members.js 自動產生的，不要直接修改：要改內容請改 data/profiles.json，要改版型請改 person.html -->\n<html lang="zh-Hant" data-member="${esc(id)}">`)
    .replace("<title>成員介紹</title>", `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="1987 Team 成員介紹">(<!--.*?-->)?/, `<meta name="description" content="${esc(desc)}">\n  <link rel="canonical" href="${esc(url)}">\n  <meta property="og:site_name" content="${esc(site.title || "1987 Team")}">`)
    .replace('<main id="profile"></main>', `<main id="profile">\n    ${body}\n  </main>`);

  fs.writeFileSync(path.join(ROOT, `member-${id}.html`), html);
  out.push(id);
}

/* 清掉已經不在名冊裡的舊頁面 */
fs.readdirSync(ROOT).forEach((f) => {
  const m = f.match(/^member-(.+)\.html$/);
  if (m && !out.includes(m[1])) { fs.unlinkSync(path.join(ROOT, f)); console.log(`刪除 ${f}（名冊裡已經沒有這位成員）`); }
});

/* sitemap.xml：首頁＋每位成員的頁面 */
const urls = [SITE_URL, ...out.map((id) => `${SITE_URL}member-${id}.html`)];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);

console.log(`產生 ${out.length} 個成員頁：${out.map((id) => `member-${id}.html`).join("、")}，並更新 sitemap.xml`);
