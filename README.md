# 1987 Team

1987 Team 的官方網站。純靜態網站（HTML / CSS / JS），部署在 GitHub Pages。

## 檔案結構

```
index.html      首頁（主視覺、跑馬燈、成員名冊、主題專區）
person.html     成員個人頁（person.html?id=成員id）
js/data.js      ★ 網站標題、成員資料
data/topics.json ★ 主題專區（關於我們、我們的作品…）
js/common.js    共用工具、預設圖片、所有動畫
js/main.js      首頁渲染
js/person.js    個人頁渲染
css/style.css   樣式（主色在最上方的 --accent）
images/         放你的圖片
```

## 新增內容

編輯 `js/data.js`（成員）與 `data/topics.json`（主題）：

- **新增成員**：在 `staff: [ ... ]` 裡複製一段 `{ id: ..., name: ... }`，貼到最後，前一段結尾加逗號，並給新的、不重複的 `id`。首頁會自動出現卡片，點進去就是他的個人頁。
- **新增主題**：打開 `data/topics.json`，複製一整段 `{ ... }` 貼在最後（每段之間要有逗號，最後一段後面不能有逗號）。有幾筆，首頁就依序往下排幾個區塊，版面自動左右交錯。每段欄位：
  - `title` 標題
  - `description` 說明（要分段可改成 `["第一段", "第二段"]`）
  - `image` 圖片位置，例如 `"images/about.jpg"`，留空自動產生預設圖
  - `link` 按鈕網址：外部網址、站內頁面，或 `"#members"` 回到成員區；留空 `""` 就不顯示按鈕。按鈕文字固定為「前往查看」
  - `en` / `ja`（可省略）英文、日文版的標題與說明，沒填就顯示中文
  - JSON 不能寫註解，文字裡的雙引號要寫成 `\"` 或改用「」。主題要透過網址開啟（本機測試或 GitHub Pages）才讀得到，直接雙擊 index.html 不會顯示。
- **圖片**：放進 `images/`，欄位填 `"images/檔名.jpg"`；留空會自動產生漸層預設圖。成員照片建議直式 3:4。

## 更新網站

```
git add -A
git commit -m "更新內容"
git push
```

約一分鐘後 GitHub Pages 會自動更新。
