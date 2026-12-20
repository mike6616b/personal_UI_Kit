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

## 可直接貼給 Codex

把下方整段貼到目標專案的 Codex 對話；不需要先設定 `~/.claude`。

```text
請在目前專案套用「石與水」UI Kit，只改我本次指定的頁面或元件。
規格來源：https://github.com/mike6616b/personal_UI_Kit
1. 從此 repo 讀取 DESIGN.md、tokens.css、check.js，並參考 index.html 的正反例與相關場景。若無法讀取，先說明缺哪些檔，不要猜規格。
2. 依序以我本次需求、目標專案的 DESIGN.md、目標專案現有 tokens／元件、這份 UI Kit 為準。既有專案優先沿用已在用的元件，將相同語意對應到現有 tokens；新專案可直接引入本 kit 的 tokens.css。不要另寫一套相同色值，也不要重做不在範圍內的 UI。
3. 先選擇最貼近的場景。密集手機列參考展示頁 #mobile-dense：數值與操作同列，操作面積足夠，編輯錯誤要可讀，刪除前要確認。
4. 驗收時跑既有測試，並用 node <UI Kit 目錄>/check.js <實際改到的 HTML/CSS/SCSS> 檢查適用檔案。它不直接掃 JSX／TSX 或 Tailwind class；這些請另用專案檢查與實際畫面驗證，不要把零檔案、零錯誤當成通過。
5. 開啟實際畫面，檢查桌機與 375px 手機；密集操作再驗 320px／390px、鍵盤焦點和錯誤／取消狀態。回報改動、測過的項目與未驗證項目。
```

可操作示範：[手機密集操作：訓練組數列](https://mike6616b.github.io/personal_UI_Kit/#mobile-dense)。資料為虛構，重新整理會重設。

研究情境：[營運情境比較](https://mike6616b.github.io/personal_UI_Kit/#research-scenarios)。見 DESIGN.md §10.6：模型選擇是否展示元件，經驗證的資料與固定公式分開；無 JavaScript 仍可用表格比較。

## 使用

```bash
node check.js <檔案或資料夾>
```

0 個錯誤才算通過。展示頁直接用瀏覽器開啟 `index.html` 即可。
