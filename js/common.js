/* 共用工具：跳脫 HTML、預設圖片 */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const svgUri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

/* 預設大頭照（沒填 avatar 時使用） */
const DEFAULT_AVATAR = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#4aa8ee"/><stop offset="1" stop-color="#1f7fd8"/></linearGradient></defs>
  <rect width="200" height="200" rx="28" fill="url(#g)"/>
  <circle cx="100" cy="72" r="34" fill="#eef2f7"/>
  <path d="M38 168c0-36 28-58 62-58s62 22 62 58z" fill="#eef2f7"/>
</svg>`);

/* 預設主題圖（沒填 image 時使用） */
const DEFAULT_IMAGE = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c4e6fb"/><stop offset="1" stop-color="#f2f8fd"/></linearGradient></defs>
  <rect width="300" height="300" fill="url(#s)"/>
  <g fill="#fff"><circle cx="150" cy="58" r="30"/><circle cx="118" cy="68" r="20"/><circle cx="182" cy="70" r="18"/>
  <rect x="98" y="66" width="104" height="22" rx="11"/></g>
  <path d="M0 205c60-10 110-5 160 10s100 15 140 5v80H0z" fill="#c8df8a"/>
  <path d="M0 240c50-15 90-12 140 0s110 10 160 0v60H0z" fill="#88a304"/>
</svg>`);

const imgOr = (src, fallback) => (src && String(src).trim()) ? src : fallback;
