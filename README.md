# 1987瘋人院

純靜態網站（HTML / CSS / JS），可直接部署到 GitHub Pages。

## 檔案結構

```
index.html      首頁（橫幅、人員名冊、主題專區）
person.html     個人介紹頁（person.html?id=人物id）
js/data.js      ★ 所有內容都在這裡編輯
js/common.js    共用工具、預設圖片
js/main.js      首頁渲染
js/person.js    個人頁渲染
css/style.css   樣式
images/         放你的圖片
```

## 新增內容

只要編輯 `js/data.js`：

- **新增人物**：在 `staff: [ ... ]` 裡複製一段 `{ id: ..., name: ... }`，貼到最後，前一段結尾加逗號，並給新的、不重複的 `id`。首頁會自動出現卡片，點進去就是他的個人頁。
- **新增主題**：在 `topics: [ ... ]` 裡同樣複製一段。版面會自動左右交錯。
- **圖片**：放進 `images/`，欄位填 `"images/檔名.jpg"`；留空會顯示預設圖示。

存檔後重新整理網頁即可看到。

## 部署到 GitHub Pages

1. 在 GitHub 建立新的 repository，把這個資料夾的所有檔案上傳（或 `git push`）。
2. 到 repository 的 **Settings → Pages**。
3. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`，按 Save。
4. 約一分鐘後，網站會出現在 `https://你的帳號.github.io/repository名稱/`。
