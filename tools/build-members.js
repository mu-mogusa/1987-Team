/* 產生成員靜態頁：members/<id>/index.html（網址 members/<id>/，一位成員一頁）和 sitemap.xml
 *
 * 為什麼要這樣：個人頁的內容是 JS 讀 JSON 之後才畫出來的，Google 不一定會執行 JS。
 * 這支腳本把名字、標題、搜尋結果的內文（meta description）、背景故事直接寫進 HTML，
 * 頁面打開後還是由 js/person.js 照原本的樣子畫出來，看起來不會變。
 *
 * 用法：node tools/build-members.js
 * GitHub 上 data/ 或 js/data.js、person.html 有變動時，.github/workflows/build-members.yml 會自動執行，
 * 所以 Discord 機器人改了資料也會跟著更新，不用手動跑。
 * 版型來自 person.html：要改個人頁的 <head> 或結構，改 person.html，不要直接改 members/ 裡的檔案。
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
/* 寫進頁面的成員資料：拿掉給人看的 _說明，< 轉成 \u003c 避免提早結束 <script> */
const PROFILES_INLINE = JSON.stringify(Object.fromEntries(Object.entries(profiles).filter(([k]) => !k.startsWith("_")))).replace(/</g, "\\u003c");

/* 確定版型裡有要替換的地方，沒有就停下來，避免產生壞掉的頁面 */
const MARKS = ['<html lang="zh-Hant">', "<title>成員介紹</title>", '<meta name="description" content="1987 Team 成員介紹">', '<main id="profile"></main>', '<script src="js/data.js'];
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
  const url = `${SITE_URL}members/${id}/`;
  /* 圖片：頭像、全身照、作品圖。寫進 HTML 讓 Google 不執行 JS 也看得到 */
  const avatar = blank(prof.avatar) ? (blank(p.avatar) ? "" : p.avatar) : prof.avatar;
  const fullBody = blank(prof.fullBody) ? (blank(p.fullBody) ? "" : p.fullBody) : prof.fullBody;
  const abs = (src) => /^https?:\/\//.test(src) ? src : SITE_URL + src.replace(/^\.?\//, "");
  const images = [
    fullBody && { src: fullBody, alt: name },
    avatar && { src: avatar, alt: name },
    ...works.filter((w) => !blank(w.image)).map((w) => ({ src: w.image, alt: `${w.title}（${name}）` })),
  ].filter(Boolean);
  const ogImage = avatar || fullBody;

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
    ...images.map((im) => `      <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">`),
    `    </article>`,
  ].filter(Boolean).join("\n");

  const html = template
    .replace('<html lang="zh-Hant">', () => `<!-- 這個檔案是 tools/build-members.js 自動產生的，不要直接修改：要改內容請改 data/profiles.json，要改版型請改 person.html -->\n<html lang="zh-Hant" data-member="${esc(id)}">`)
    .replace('<meta charset="UTF-8">', () => '<meta charset="UTF-8">\n  <base href="../../"><!-- 頁面在 members/<id>/ 裡：css、js、圖片、資料檔都從網站根目錄讀 -->')
    .replace("<title>成員介紹</title>", () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="1987 Team 成員介紹">(<!--.*?-->)?/, () => `<meta name="description" content="${esc(desc)}">\n  <link rel="canonical" href="${esc(url)}">\n  <meta property="og:site_name" content="${esc(site.title || "1987 Team")}">${ogImage ? `\n  <meta property="og:image" content="${esc(abs(ogImage))}">` : ""}`)
    .replace('<main id="profile"></main>', () => `<main id="profile">\n    ${body}\n  </main>`)
    .replace('<script src="js/data.js', () => `<script>window.PROFILES_DATA = ${PROFILES_INLINE};</script><!-- 成員資料直接寫在頁面裡：搜尋引擎執行 JS 時不一定讀得到 data/profiles.json -->\n  <script src="js/data.js`);

  fs.mkdirSync(path.join(ROOT, "members", id), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "members", id, "index.html"), html);
  out.push({ id, images: images.map((im) => abs(im.src)) });
}

/* 清掉已經不在名冊裡的成員資料夾，以及舊版的 member-<id>.html */
if (fs.existsSync(path.join(ROOT, "members"))) fs.readdirSync(path.join(ROOT, "members")).forEach((d) => {
  if (!out.some((m) => m.id === d)) { fs.rmSync(path.join(ROOT, "members", d), { recursive: true, force: true }); console.log(`刪除 members/${d}/（名冊裡已經沒有這位成員）`); }
});
fs.readdirSync(ROOT).filter((f) => /^member-.+\.html$/.test(f)).forEach((f) => { fs.unlinkSync(path.join(ROOT, f)); console.log(`刪除舊版 ${f}`); });

/* sitemap.xml：首頁＋每位成員的頁面，成員頁附上頁面裡的圖片（給 Google 圖片搜尋） */
const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const entries = [`  <url><loc>${SITE_URL}</loc></url>`, ...out.map((m) =>
  `  <url><loc>${SITE_URL}members/${m.id}/</loc>${[...new Set(m.images)].map((src) => `<image:image><image:loc>${xml(src)}</image:loc></image:image>`).join("")}</url>`)];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join("\n")}\n</urlset>\n`);

console.log(`產生 ${out.length} 個成員頁：${out.map((m) => `members/${m.id}/`).join("、")}，並更新 sitemap.xml`);
