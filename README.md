# 1987 Team

1987 Team 的官方網站。純靜態網站（HTML / CSS / JS），部署在 GitHub Pages：
https://mu-mogusa.github.io/1987-Team/

## 檔案結構

```
index.html             首頁（主視覺、跑馬燈、成員名冊、主題專區）
person.html            成員個人頁的版型；舊網址 person.html?id=成員id 會自動轉到 members/成員id/
members/成員id/        成員個人頁（自動產生，不要直接改）
tools/build-members.js 產生 members/ 個人頁和 sitemap.xml 的腳本
.github/workflows/     GitHub 上自動執行產生腳本的設定
data/profiles.json     ★ 成員資料卡：名字、紙條、成員的話、故事背景、社群連結
data/topics.json       ★ 主題與作品：首頁主題專區、成員個人頁的作品區都讀這裡
data/categories.json   ★ 作品分類：個人頁作品區的書籤
js/data.js             ★ 網站標題、成員名冊（id、職稱、頭像、全身照）
js/common.js           共用工具、多語言介面文字、動畫
js/main.js             首頁渲染
js/person.js           個人頁渲染
css/style.css          樣式（顏色變數在最上方）
images/member/         成員頭像、全身照；uploads/ 是機器人上傳的圖
images/topics/         主題、作品圖片
sitemap.xml            給 Google 的網站地圖（自動產生）
```

`images/member/source/`、`images/topics/source/` 放原始大圖，不會上傳到 GitHub，換圖時用來重新轉檔。

## 修改內容

JSON 不能寫註解，文字裡的雙引號要寫成 `\"` 或改用「」。網站要透過網址開啟（本機伺服器或 GitHub Pages）才讀得到 JSON，直接雙擊 index.html 不會顯示資料。

### 成員資料卡：`data/profiles.json`

也可以在 Discord 用機器人的 `/profile` 指令修改（見下方）。每位成員一段，以成員 id 為鍵：

- `name`、`enName` 中文名、英文名
- `quote` 成員想說的話
- `facts` 資料紙條：每張 `{ "label": 標題, "value": 內容, "icon": 圖案, "pattern": 底紋 }`。`icon` 可以填的圖案名稱和鍵盤符號，寫在檔案最上方的 `_說明`
- `story` 故事背景，每段一個字串：`["第一段", "第二段"]`
- `social` 社群連結，網址留空就不顯示
- `en` / `ja` 英文、日文版本，沒填的欄位顯示中文

填 `---` 視為空白，不會顯示。

### 主題與作品：`data/topics.json`

每筆一段 `{ ... }`，每段之間要有逗號，最後一段後面不能有逗號：

- `title` 標題
- `description` 說明（分段寫成 `["第一段", "第二段"]`）
- `image` 圖片，例如 `"images/topics/xxx.webp"`；留空自動產生預設圖
- `link` 「前往查看」按鈕的網址；留空 `""` 就不顯示按鈕
- `author` 作者的成員 id，例如 `["yeee", "momu"]`。第一位是主要作者
- `category` 分類代號，填 `data/categories.json` 裡的 `id`
- `en` / `ja` 英文、日文版的標題與說明，沒填就顯示中文

一筆作品會同時出現在：

- **首頁主題專區**：依檔案順序往下排，自動左右交錯。分類標了 `"home": false` 的作品（例如角色卡）不上首頁。
- **成員個人頁的作品區**：`author` 裡每位成員的頁面都會列出，依分類分書籤。一件作品都沒有的成員，作品區整塊不顯示。

### 作品分類：`data/categories.json`

```json
{ "id": "game", "name": "遊戲", "en": { "name": "Games" }, "ja": { "name": "ゲーム" } }
```

- `id` 英文代號，作品的 `category` 填這個。改中文名稱不用動作品
- 書籤順序就是這個檔案的順序；沒有作品的分類不顯示書籤
- 加上 `"home": false`，這個分類的作品只放個人頁、不上首頁
- 作品填了這裡沒有的代號，只會出現在「全部」，瀏覽器主控台會印出警告

### 成員名冊：`js/data.js`

`staff` 裡每位成員一段。新增成員時複製一段、給一個不重複的 `id`，再到 `data/profiles.json` 加上同 id 的資料。`site.memberPages` 設成 `false` 可以暫時鎖住所有個人頁。

### 成員個人頁：`members/成員id/`

個人頁的內容原本是 JS 讀 JSON 後才畫出來，Google 不一定讀得到。所以每位成員另外產生一個靜態頁 `members/成員id/`（檔案是 `members/成員id/index.html`），名字、標題、搜尋結果的內文和背景故事直接寫在 HTML 裡；打開後仍由 `js/person.js` 畫出正式版面，看起來跟原本一樣。

- 不要直接改 `members/` 裡的檔案：內容改 `data/profiles.json`，版型改 `person.html`
- GitHub 上 `data/`、`js/data.js`、`person.html` 有變動時，GitHub Actions 會自動重新產生並 commit 一筆「Build member pages」，機器人改的資料也一樣
- 本機想先看結果，執行 `node tools/build-members.js`
- 新增或刪除成員時，頁面和 sitemap.xml 也會跟著自動新增、刪除

### 圖片

- 統一轉成 WebP，檔案小、載入快。不要裁切原圖
- 成員頭像建議正方形；全身照建議去背 PNG 轉 WebP

## Discord 機器人

另一個專案 [1987-Team-bot](https://github.com/mu-mogusa/1987-Team-bot)：成員在指定的 Discord 群組用 `/profile` 指令修改自己的資料卡，送出前會再確認一次，確認後直接寫進 `data/profiles.json` 並推上 GitHub。每位成員只能改自己的資料。

機器人會直接 commit 到 GitHub，所以本機修改前先拉最新版：

```
git pull
```

## 本機預覽

在專案資料夾執行，再打開 http://127.0.0.1:8000/

```
python -m http.server 8000 --bind 127.0.0.1
```

改了 CSS / JS 後，記得把 `index.html`、`person.html` 裡的 `?v=` 版本號一起改掉，瀏覽器才不會讀到舊的快取；再執行 `node tools/build-members.js`，讓 `members/` 裡的個人頁也換成新的版本號。

## 更新網站

```
git pull
git add -A
git commit -m "更新內容"
git push
```

約一分鐘後 GitHub Pages 會自動更新。如果這次改到成員資料，GitHub Actions 會再推一筆「Build member pages」，下次修改前記得先 `git pull`。
