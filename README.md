# UI Kit — 石與水

給 AI 與人共用的設計規範：文件是根，頁面依 tokens 實際呈現。

展示頁：https://mike6616b.github.io/personal_UI_Kit/  （GitHub Pages，push 到 main 後自動更新）

| 檔案 | 角色 |
|---|---|
| `DESIGN.md` | 規則：可檢查的條件（色彩、字體、間距、元件、狀態、格式、雙語、禁用清單、場景設定檔） |
| `tokens.css` | 數值：色、字、間距的唯一來源 |
| `index.html` | 展示頁：直接讀取 `tokens.css` 呈現的範例 |
| `check.js` | 檢查腳本：抓出違反禁用清單的 CSS／HTML |
| `palette-options.html` | 配色選定過程的比較紀錄（已定案 D「石與水」） |

## 使用

```bash
node check.js <檔案或資料夾>
```

0 個錯誤才算通過。展示頁直接用瀏覽器開啟 `index.html` 即可。
