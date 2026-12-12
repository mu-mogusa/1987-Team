# 1987 Team

1987 Team 的官方網站。純靜態網站（HTML / CSS / JS），部署在 GitHub Pages。

## 檔案結構

```
index.html      首頁（主視覺、跑馬燈、成員名冊、主題專區）
person.html     成員個人頁（person.html?id=成員id）
js/data.js      ★ 所有內容都在這裡編輯
js/common.js    共用工具、預設圖片、所有動畫
js/main.js      首頁渲染
js/person.js    個人頁渲染
css/style.css   樣式（主色在最上方的 --accent）
images/         放你的圖片
```

## 新增內容

只要編輯 `js/data.js`：

- **新增成員**：在 `staff: [ ... ]` 裡複製一段 `{ id: ..., name: ... }`，貼到最後，前一段結尾加逗號，並給新的、不重複的 `id`。首頁會自動出現卡片，點進去就是他的個人頁。
- **新增主題**：在 `topics: [ ... ]` 裡同樣複製一段，版面會自動左右交錯。
- **圖片**：放進 `images/`，欄位填 `"images/檔名.jpg"`；留空會自動產生漸層預設圖。成員照片建議直式 3:4。

## 更新網站

```
git add -A
git commit -m "更新內容"
git push
```

約一分鐘後 GitHub Pages 會自動更新。
