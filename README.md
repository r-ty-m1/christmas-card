# 立體聖誕賀卡

- `edit.html`：填寫收件人、標題、祝福語、署名，產生專屬連結
- `index.html`：賀卡本體，從網址 `#c=` 之後讀取文字；沒有內容時顯示預設祝福
- `codec.js`：文字與連結互轉、字數限制

純靜態網頁，不需要建置，可直接用 GitHub Pages 發佈。卡片文字只存在連結裡，不會存進這個 repo。

本機預覽：`python3 -m http.server`，再開啟 `http://localhost:8000/edit.html`
