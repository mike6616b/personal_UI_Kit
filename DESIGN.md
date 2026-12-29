# DESIGN.md — 公司層 UI Kit

本文件是所有網站、dashboard、小工具、文件站與投影片的設計規範，主要寫給 AI 讀。規則都寫成**可檢查的條件**；看效果請開展示頁。

| 檔案 | 角色 |
|---|---|
| `~/.claude/DESIGN.md`（本檔；實體檔在 `~/.claude/company/ui-kit/DESIGN.md`，以 symlink 連結） | 規則：做什麼、不做什麼、怎麼驗收 |
| `~/.claude/company/ui-kit/tokens.css` | 數值：色、字、間距的唯一來源 |
| `~/.claude/company/ui-kit/index.html` | 展示頁：依 tokens.css 實際呈現的範例；線上版 https://mike6616b.github.io/personal_UI_Kit/ |
| `~/.claude/company/ui-kit/check.js` | 檢查腳本：自動抓出違反禁用清單的 CSS／HTML |

## 0. 使用方式

- **優先順序**：使用者本次需求 → 專案層 `DESIGN.md` → 既有專案的 tokens／元件 → 本檔。專案層只寫「與本檔不同的地方」與理由。
- **MUST** 是硬性規則，違反就要改；**SHOULD** 是預設做法，偏離時在交付說明裡寫理由。
- 數值一律引用 `tokens.css` 的變數名稱，不在程式裡寫死色值。無法引用外部 CSS 的環境（例如 Apps Script 單檔、Google Slides），複製 tokens 的值並在檔頭註明來源。
- 交付前跑 §12 的檢查。

## 1. 原則

1. **先看資訊結構，再決定版面。** 每個元素都要回答「它在傳達什麼」；拿掉後讀者不會少知道任何事，就拿掉。
2. **用排版分層，不用容器分層。** 層級靠字級對比、留白、對齊與 1px 分隔線建立，而不是外框、底色卡片或陰影。
3. **一個畫面只有一個焦點。** 焦點色在同一個視圖裡只標一件最重要的事。
4. **克制但不冷。** 暖灰底、深灰字、低彩度焦點色；不做賽博龐克、霓虹、深紫漸層、玻璃擬態。
5. **中英雙語從第一天就考慮。** 版面要撐得住英文較長的字串。

## 2. 色彩

### 2.1 Tokens

| Token | 值 | 用途 | 對 bg 對比 | 可當文字 |
|---|---|---|---:|---|
| `--color-bg` | #EEEDE8 | 主背景、大面積底色 | — | — |
| `--color-surface` | #FBFBF7 | 表格、面板、輸入框底（對 bg 1.13） | — | — |
| `--color-ink` | #2F3236 | 主要文字、標題 | 10.99 | 是 |
| `--color-muted` | #5E6266 | 次要文字、說明、軸標籤 | 5.25 | 是 |
| `--color-line` | #D3D3CD | 細分隔線（裝飾性） | 1.28 | 否 |
| `--color-line-strong` | #7C7E7F | 表單框線、表頭底線、圖表基準軸 | 3.48 | 否 |
| `--color-accent` | #2B6A7B | 深水色：焦點數字、按鈕、連結、焦點折線 | 5.19 | 是 |
| `--color-accent-fill` | #9FD0DE | 水色：面積填色、深底上的焦點 | 1.43 | 否（淺底上） |
| `--color-accent-soft` | #DCEDF1 | 強調列、選取狀態底色（不用於 hover） | — | — |
| `--color-accent-hover` | #275766 | 主要按鈕 hover 底；文字按鈕、連結 hover 字 | 6.78 | 是 |
| `--color-accent-pressed` | #234552 | 主要按鈕按下底；文字按鈕、連結按下字 | 8.76 | 是 |
| `--color-neutral-hover` | #E5E4DF | 次要、圖示、分段按鈕 hover 底 | — | — |
| `--color-neutral-pressed` | #DBDBD5 | 次要、圖示、分段按鈕按下底 | — | — |
| `--color-up` | #A33A34 | 上漲（紅） | 5.58 | 是 |
| `--color-down` | #2B7530 | 下跌（森林綠） | 4.85 | 是 |
| `--color-up-mid`／`--color-up-light`／`--color-down-light`／`--color-down-mid` | #C9948E／#DBC0BB／#BDCFBA／#8DB18C | 發散色階中間色：漲跌幅分階色塊，依序 up → up-mid → up-light → surface → down-light → down-mid → down；算法：mid＝主色與 bg 各半混合，light＝主色 25%＋bg 75%，主色改了要照此重算；只當面積，色塊上的字用 ink（最低 4.97）；例外：up-light／down-light 可在 deep 底上當文字（7.47／7.80，例如深底提示框的漲跌字） | — | 否（淺底上）；up-light／down-light 在 deep 底上是 |
| `--color-err` | #8E2C4A | 系統錯誤（酒紅，與上漲的磚紅區隔） | 6.87 | 是 |
| `--color-warn` | #86641C | 注意、資料延遲 | 4.65 | 是 |
| `--color-deep` | #1F3540 | 投影片封面、深色區塊 | — | — |
| `--color-on-deep` | #EEEDE8 | 深底上的主要文字 | 10.91（對 deep） | 是 |
| `--color-on-deep-muted` | #A9B6BC | 深底上的次要文字 | 6.16（對 deep） | 是 |
| `--color-accent-on-deep` | #9FD0DE | 深底上的焦點 | 7.65（對 deep） | 是 |
| `--color-series-2` | #6E7174 | 圖表比較系列 | 4.19 | 否 |
| `--color-series-3` | #B4B6B5 | 圖表背景系列 | — | 否 |
| `--color-overlay` | rgba(31,53,64,.45) | 對話框遮罩 | — | 否 |

### 2.2 規則

- **C-01 MUST** 不使用純白（`#FFF`、`#FFFFFF`、`white`、`rgb(255,255,255)`）作為任何背景或文字色。
- **C-02 MUST** 不使用純黑（`#000`、`#000000`、`black`、`rgb(0,0,0)`）。主要文字對背景的對比度維持在 10–12:1。
- **C-03 MUST** 只使用 §2.1 的 tokens。需要新顏色時，先在本檔與 tokens.css 加 token 並記錄於 §14，不在元件裡自創色值。
- **C-04 MUST** 文字對背景對比 ≥ 4.5:1；圖形、框線、圖表系列等「理解所需」的非文字元素 ≥ 3:1。
- **C-05 MUST** `--color-accent-fill`（水色）在淺色底上只能當**面積填色**，不得當文字、細線、折線、圖示。需要線條或文字時用 `--color-accent`。
- **C-06 MUST** 漲跌採華人慣例：**上漲紅 `--color-up`、下跌綠 `--color-down`**，且一律同時加 ▲／▼ 符號，不能只靠顏色。持平用 `--color-muted` 加「—」。漲跌數字即使是畫面焦點（例如投影片主角數字），仍用 up／down 色＋▲▼，C-06 優先於 C-09。
- **C-07 MUST** 系統狀態與漲跌分開：錯誤用 `--color-err`（酒紅，不同於上漲的磚紅），完成用 `--color-accent`，不使用 `--color-down`（綠）表示成功。錯誤一律附文字標籤，不只靠色差區分。
- **C-08 SHOULD** 面積占比約為：bg 45%、surface 25%、ink 10%、muted 6%、line 4%、accent／accent-fill 合計 ≤ 6%、狀態色合計 ≤ 2%。
- **C-09 MUST** 同一視圖中 `--color-accent` 標示的焦點不超過一組（一個 KPI、一條折線或一列資料）。按鈕、連結、鍵盤焦點樣式、「完成」狀態標記不計入；同一指標同時出現在 KPI 與圖表上，算同一組。
- **C-10 MUST** 強調與焦點不能只靠色相區分。淺色底色（`--color-accent-soft`、`--color-neutral-hover`）與周圍的明度差都很小，只能當輔助，必須再搭配字重、符號、文字、位置或尺寸其中一項。判斷方式：§12 灰階測試下仍分得出來。

## 3. 字體

### 3.1 字族

| Token | 字體 | 用途 |
|---|---|---|
| `--font-serif` | Montserrat → Noto Serif TC | 標題：中文自動走襯線，標題中的英文與數字走 Montserrat |
| `--font-sans` | Montserrat → Noto Sans TC | 內文、介面、表格；拉丁字與數字自動用 Montserrat，中文落到 Noto Sans TC |
| `--font-num` | Montserrat | 主角數字：dashboard KPI、投影片大數字（600） |
| `--font-slide-title` | 同 `--font-serif` | 舊名，保留相容；新寫的程式直接用 `--font-serif` |
| `--font-mono` | 系統等寬字 | 只用於程式碼區塊（T-06 的唯一例外） |

載入方式（Google Fonts）：

```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@500;700&display=swap" rel="stylesheet">
```

- **T-01 MUST** 只使用 Noto Serif TC、Noto Sans TC、Montserrat 三個字族；`--font-mono` 只用於程式碼區塊。Microsoft JhengHei、Inter、Roboto、系統字體只能出現在 fallback。
- **T-02 MUST** 字重只用 400、500、600（僅 Montserrat 主角數字）、700（標題，含標題中的 Montserrat 英文與數字；Noto Sans TC 粗體強調）。
- **T-03 MUST** 數字寬度依情境選擇（Montserrat 預設為比例數字，加 `tabular-nums` 切成等寬）：

  | 用等寬 `tabular-nums` | 用比例（預設，或 `proportional-nums`） |
  |---|---|
  | 表格數字欄（靠右對齊）、KPI 數值與漲跌幅、圖表軸與資料標籤、會即時變動的數字（計數器、時間、倒數）、頁碼、日期區間等需上下對齊的數字 | 內文與說明句中的數字、標題中的數字、投影片主角大數字（`.big`，等寬會讓「1」兩側留出明顯空隙） |

  判斷原則：數字會和上下列比較、或數值會變動時用等寬；單獨出現、以閱讀為主時用比例。
- **T-04 MUST** 中文不加字距（`letter-spacing` 為 0）、不轉大寫；`text-transform: uppercase` 只用於英文小標籤，且 `letter-spacing` ≤ 0.04em。
- **T-05 MUST** 不使用斜體強調中文；強調用字重 500／700 或焦點色。

### 3.2 數字字體分工（依場景）

| 場景 | 主角數字 | 其他數字 |
|---|---|---|
| Dashboard、小工具 | `--font-num`（Montserrat 600） | `--font-sans`（Montserrat） |
| 投影片 | `--font-num`（Montserrat 600） | `--font-num` |
| 文件站 | 不設主角數字 | `--font-sans`（Montserrat） |

- **T-06 MUST** 所有場景的**英文字母與阿拉伯數字**一律使用 Montserrat；Noto Serif TC、Noto Sans TC 只負責中文字。做法是字體堆疊永遠把 Montserrat 排第一（tokens 都已如此），讓中文自動落到 Noto 字族；不得直接寫 `font-family: "Noto Serif TC"` 或 `"Noto Sans TC"` 開頭的堆疊。唯一例外是 `--font-mono` 的程式碼區塊。同一畫面內，同類數據不得出現兩種字體。

### 3.3 字級

介面（dashboard／小工具／文件）使用 `--text-xs`～`--text-3xl`：12／14／16／20／24／32／40px。

- **T-07 MUST** 介面最小字級 12px；內文預設 16px（dashboard 表格可用 14px）。SVG 圖表的文字在實際顯示寬度（含 375px 手機）縮放後仍須 ≥ 12px。展示用的投影片縮圖不適用，投影片本身依 1920 基準檢查。
- **T-08 SHOULD** 標題行高 1.25、中文內文行高 1.6。
- **T-10 MUST** 介面字級只能用上列七級，以 `var(--text-*)` 引用，不自創中間值（13、15、18px 等）。例外只有三種：投影片（用下表）、SVG 圖表文字（依 T-07，以縮放後的實際大小為準）、字體樣本展示。寫死的例外在同一行加註解 `/* T-10 例外：原因 */`，check.js 才會略過。
- **T-11 SHOULD** 標題與短文案的最後一行不留單一個字：標題用 `text-wrap: balance`，內文段落用 `text-wrap: pretty`。瀏覽器不支援時照一般方式換行，不用 `<br>` 硬斷；投影片等固定版面可手動斷在詞與詞之間。

投影片以 1920×1080 為基準（等比縮放）：

| 角色 | 尺寸 | 字體 |
|---|---:|---|
| 頁尾、資料來源 | 20px | `--font-sans` 400 |
| 內文、條列 | 28px | `--font-sans` 400 |
| 小標題 | 40px | `--font-serif` 700 |
| 頁面標題 | 64px | `--font-serif` 700 |
| 封面標題 | 96–120px | `--font-serif` 700 |
| 主角數字 | 200–280px | `--font-num` 600 |

- **T-09 SHOULD** 投影片上最大字與最小字的比例 ≥ 8 倍，用字級差建立第一眼焦點。

## 4. 間距與版面

- **S-01 MUST** 所有 margin、padding、gap 取自 `--space-1`～`--space-9`（4／8／12／16／24／32／48／64／96px）。
- **S-02 SHOULD** 群組內間距 ≤ 16px，群組之間 ≥ 32px；層級越高，間距越大。
- **L-01 MUST** 頁面層級的版面使用 12 欄網格（元件內部與 ≤ 480px 的單欄表單不受此限）；dashboard／工具最大寬 `--content-max`（1200px），文件內文行寬 ≤ `--prose-max`（40em，約 40 個中文字）；桌機長文每行以 35–40 字為宜，手機依螢幕寬度自然換行。
- **L-02 MUST** 不在卡片裡再放卡片；區塊之間用 1px `--color-line` 分隔線，不用底色方塊。
- **L-03 MUST** 不使用「左側粗色條」標示強調（`border-left` ≥ 2px 的彩色邊）。
- **L-04 SHOULD** 不把所有內容排成等寬卡片網格。重複項目（KPI、清單）用分隔線隔開的開放式排列。
- **L-05 SHOULD** 版面可不對稱（例如 8＋4 欄），刻意留白一欄，比置中對稱更好。

## 5. 元件

### 按鈕

- **B-01 MUST** 圓角 `--radius`（2px），不做膠囊形狀；高度 36px（小）／40px（預設）。
- **B-02 MUST** 三種樣式：主要（`--color-accent` 底、`--color-surface` 字）、次要（透明底、`--border-strong`、`--color-ink` 字）、文字（`--color-accent` 字加底線）。同一區塊（以分隔線或標題劃分的一個視覺群組）主要按鈕最多一個。
- **B-03 MUST** 按鈕文字是動詞或動詞片語（「匯出 CSV」，不寫「點這裡」）；不設固定寬度。
- **B-04 MUST** 不放圖示，除非該操作沒有文字也能被理解（關閉、展開）。
- **B-05 MUST** 每種按鈕都要有五種狀態，顏色只能取下表，不自行調深或調淺。狀態之間只變色，不位移、不縮放、不加陰影；轉場 `--duration`。

| 樣式 | 預設 | hover | 按下（`:active`） | 鍵盤焦點（`:focus-visible`） | 停用 |
|---|---|---|---|---|---|
| 主要 | `accent` 底、`surface` 字 | `accent-hover` 底 | `accent-pressed` 底 | `--focus-ring`，外距 2px | 透明底、`line` 框、`muted` 字 |
| 次要 | 透明底、`line-strong` 框、`ink` 字 | `neutral-hover` 底、`ink` 框 | `neutral-pressed` 底、`ink` 框 | 同上 | 同上 |
| 文字 | `accent` 字＋底線 | `accent-hover` 字 | `accent-pressed` 字 | 同上 | `muted` 字、無底線 |
| 圖示／分段 | 透明底、`ink` 圖示 | `neutral-hover` 底 | `neutral-pressed` 底 | 同上 | `muted` 圖示 |
| 分段（已選取） | `accent` 底、`surface` 字 | `accent-hover` 底 | `accent-pressed` 底 | 同上 | — |

- **B-06 MUST** hover 底色不使用 `--color-accent-soft`；它保留給「選取中」與強調列，hover 與選取必須看得出差別。停用狀態同時設 `disabled`（或 `aria-disabled="true"`）與 `cursor: not-allowed`，不只靠變淡。

### 表單

- **F-01 MUST** 輸入框 `--color-surface` 底、`--border-strong`、2px 圓角；聚焦時 `--focus-ring`。
- **F-02 MUST** 標籤在輸入框上方，不使用 placeholder 取代標籤；格式範例寫在下方提示文字。
- **F-03 MUST** 錯誤時框線與提示改為 `--color-err`，提示寫出「錯在哪＋正確範例」。
- **F-04 MUST** 日期區間用兩個日期選單（`<input type="date">`），分別標示「開始日期」「結束日期」，以 `<fieldset>`＋`<legend>` 包成一組，中間用「–」連接；結束日期不可早於開始日期（以 `min`／`max` 互相限制）。不用單一文字框輸入區間。日期選單上方放一組快速區間按鈕，預設四個：本月（當月 1 日至今天）、上月（上月 1 日至月底）、近 30 天（含今天往前 30 天）、今年至今（1/1 至今天）。點按鈕時同時填入開始與結束日期；目前區間符合某個按鈕時，該按鈕以 `aria-pressed="true"` 標示選取（`--color-accent` 底、`--color-surface` 字），手動改日期後若不再符合就取消選取。按鈕組為 1px `--border-strong` 相連的直角分段，不做膠囊形狀。結束日期上限為今天。
- **F-06 MUST** 輸入框與下拉選單的狀態：預設 `line-strong` 框；hover `ink` 框；聚焦 `--focus-ring`；錯誤 `err` 框＋提示（F-03）；停用 `bg` 底、`line` 框、`muted` 字。框線粗細維持 1px，不因狀態改變尺寸。
- **F-05 MUST** 下拉選單不使用原生 `<select>` 的展開面板（系統樣式，與本 kit 風格不一致），改用自訂元件：
  - 觸發鈕外觀同輸入框：高 40px、`--color-surface` 底、`--border-strong`、2px 圓角；右側箭頭 12×8px `--color-muted`，距右邊框 `--space-4`（16px），右內距 `--space-7`（48px）。hover 與展開時框線 `--color-ink`。
  - 展開面板：觸發鈕下方 `--space-1`（4px）、與觸發鈕同寬、`--color-surface` 底、`--border-strong`、2px 圓角、**無陰影**；最高 240px，超過時面板內捲動。
  - 選項：高 36px、左內距 `--space-3`、右內距 `--space-7`；hover 與鍵盤目前項 `--color-neutral-hover` 底；已選項 `--color-accent` 字、字重 500，右側 ✓（`--color-accent`），不使用 `--color-accent-soft` 底。
  - 選項超過 15 個時改用可輸入搜尋的元件（另行設計），不把長清單塞進下拉。
- **F-07 MUST** 自訂下拉要符合 WAI-ARIA listbox 模式：觸發鈕為 `<button>`，帶 `aria-haspopup="listbox"`、`aria-expanded`，以 `aria-labelledby` 同時指向標籤與目前值；面板 `role="listbox"`，選項 `role="option"`＋`aria-selected`，以 `aria-activedescendant` 標示目前項。鍵盤：↓／↑／Enter／Space 開啟；↑↓ 移動、Home／End 跳首尾、輸入首字跳選、Enter／Space 選取、Esc 關閉；選取或 Esc 後焦點回到觸發鈕；點面板外關閉。表單值放在 `<input type="hidden">`。

### 表格

- **TB-01 MUST** 表格底色 `--color-surface`，外框 `--border`，不留透明底（否則與 `--color-bg` 同色、表格浮不出來）；表頭 12px `--color-muted`，下方 1px `--color-line-strong`；資料列之間 1px `--color-line`；不使用斑馬紋、不畫直向格線。
- **TB-02 MUST** 數字欄靠右、`tabular-nums`；單位寫在表頭（「業績（元）」），儲存格只放數字。
- **TB-03 SHOULD** 強調列用 `--color-accent-soft` 底色＋整列字重 `--weight-bold`，每張表最多一列。只換底色不夠：它與 `--color-surface` 的明度差只有 1.16:1，灰階下會消失（C-10）。

### KPI

- **K-01 MUST** 結構：標籤（14px `--color-muted`）→ 數字（`--font-num` 600, 32px）＋單位（14px `--color-muted`）→ 變化（▲▼＋百分比＋比較基準）。
- **K-02 MUST** KPI 之間用 1px 直線分隔，不用個別卡片框；最重要的一個數字用 `--color-accent`，其餘 `--color-ink`。
- **K-03 MUST** 焦點 KPI 不能只靠 `--color-accent` 標示：`--color-accent` 對背景 5.19:1，比 `--color-ink` 的 10.99:1 淺，灰階下看起來反而比較不重要（C-10）。因此焦點 KPI 放在第一個，數字放大一級為 `--text-3xl`（40px），欄寬加大到能完整顯示、不換行；其餘 KPI 維持 32px。寬度不足 900px 時焦點 KPI 獨佔一列，其餘並排；不足 480px 時全部單欄。

### 圖表

- **CH-01 MUST** 焦點系列用 `--color-accent`（線寬 2–2.5px），可加 `--color-accent-fill` 面積；比較系列用 `--color-series-2` 虛線；其餘 `--color-series-3`。
- **CH-02 MUST** 類別超過 3 個時不增加顏色，改用灰階＋直接標註（標籤寫在線尾或長條旁），不使用彩虹配色。
- **CH-03 MUST** 不使用 3D、陰影、漸層；圓餅圖最多 4 塊；格線用 `--color-line`，基準軸用 `--color-line-strong`。
- **CH-04 MUST** 圖表標註最新值時寫完整數字與單位（「12,480,350 元」）。

### 狀態標記

- **ST-01 MUST** 狀態用「8×8 方形色塊＋文字標籤」，不使用圓角膠囊標籤（pill／badge）。

### 對話框

- **M-01 MUST** 遮罩 `--color-overlay`；對話框 `--color-surface` 底、`--border`、無陰影、2px 圓角。

## 6. 狀態

每個會讀取資料的畫面，都要設計以下六種狀態：

| 狀態 | 色票 | 文案規則 | 範例 |
|---|---|---|---|
| 載入中 | `--color-muted` | 說明正在做什麼，超過 3 秒要給預期時間 | 正在讀取 2026/11 出貨資料…通常需要 10–20 秒 |
| 空資料 | `--color-muted`，虛線框 | 說明為什麼沒有＋提供一個下一步按鈕 | 這個區間沒有訂單。［放寬為近 90 天］ |
| 部分資料／延遲 | `--color-warn` | 說明哪部分不完整、何時會補齊 | 最新一天的資料隔一個工作天補齊，目前數字偏低屬正常 |
| 錯誤 | `--color-err` | 說明發生什麼＋使用者能做什麼＋錯誤代碼 | 無法連線至資料來源，請稍後重試（SHEET_TIMEOUT） |
| 完成 | `--color-accent` | 說明完成了什麼與數量、時間 | 已匯出 1,284 筆會員資料　2026/12/10 14:02 |
| 無權限 | `--color-muted` | 說明需要什麼權限、找誰開通 | 這個頁面需要管理者權限，請聯絡系統管理員 |

- **ST-02 MUST** 載入中不使用骨架閃光（shimmer）等裝飾動畫；超過 300ms 才顯示載入狀態，避免閃爍。
- **ST-03 MUST** 不使用「Oops」「哎呀」等口語，也不使用表情符號。
- **ST-04 MUST** 每個資料畫面顯示「資料區間」與「資料更新時間」。

## 7. 數字與日期格式

- **N-01 MUST** 所有數字使用千分位（12,480,350）。
- **N-02 MUST** 金額預設單位為「元」，寫在數字後方（12,480,350 元）；表格寫在表頭。只有在畫面上明確標示時才用「萬元」「億元」。
- **N-03 MUST** 圖表軸標籤可縮寫為「萬」，但必須在圖表標題或軸名稱註明單位（「業績（萬元）」）。
- **N-04 MUST** 百分比保留一位小數（4.2%）；變化值寫「▲ 4.2%」「▼ 1.8%」。
- **N-05 MUST** 日期 `yyyy/mm/dd`（2026/12/10），月與日補零；時間 24 小時制 `HH:mm`（2026/12/10 14:02）；區間用「 – 」（前後空格的 en dash）。
- **N-06 MUST** 英文介面使用相同的數字與日期格式，不改成 `Dec 10, 2026`。
- **N-07 MUST** 負數金額寫 `−1,200 元`（U+2212 負號），不用括號表示。

## 8. 中英雙語

- **I-01 MUST** `<html lang>` 依主要語言設定（`zh-Hant` 或 `en`）；段落內混用另一語言時加 `lang` 屬性。
- **I-02 MUST** 按鈕、標籤、導覽、表頭不設固定寬度，需能容納英文 2 倍長度；以英文版做一次版面檢查。
- **I-03 MUST** 文字容器設定 `overflow-wrap: break-word`，讓長英文字串換行而不撐破欄寬；不得在 body 或表格上使用 `overflow-wrap: anywhere`（會讓表格無法水平捲動）。數字、金額、日期加 `white-space: nowrap`，不可從中間斷開。中文不設 `word-break: break-all`。
- **I-04 SHOULD** 雙語並列時中文在前、英文在後，英文用 12px `--color-muted` Montserrat 500 大寫小標籤（例：業績總覽 SALES OVERVIEW）；單語介面不並列。
- **I-05 MUST** 中文使用全形標點（，。：），英文使用半形；中文與英文、數字之間保留一個半形空格。英文介面不使用全形空格；中文介面可用一個全形空格分隔同一行的兩項資訊（「▲ 4.2%　較上月」）。

## 9. 禁用清單（AI 味）

| 不使用 | 改用 | 檢查方式 |
|---|---|---|
| 玻璃擬態（`backdrop-filter`、半透明白卡） | 實色 `--color-surface` | check.js |
| 陰影（`box-shadow`、`drop-shadow`） | 1px `--color-line` 分隔線 | check.js |
| 漸層（`linear-gradient`、`radial-gradient`、`conic-gradient`） | 實色；圖表面積用 `--color-accent-fill` | check.js |
| 膠囊按鈕、膠囊標籤（`border-radius` > 2px） | 2px 圓角；狀態用方形色塊＋文字 | check.js |
| 純白、純黑 | `--color-bg`／`--color-surface`、`--color-ink` | check.js |
| 側邊彩色粗條卡片（`border-left` ≥ 2px） | 字級對比、留白 | check.js |
| 發光（`text-shadow`、`filter: blur`） | 無 | check.js |
| hover 浮起、縮放（`transform` 寫在 `:hover`） | 只變色（`--duration` 150ms） | check.js |
| 非 token 色值（霓虹、深紫藍、賽博龐克配色） | §2.1 tokens | check.js |
| 表情符號、裝飾性圖示、每個標題前的 icon | 文字 | 目視 |
| 裝飾性幾何圖形、光球、粒子背景 | 留白 | 目視 |
| 重複的「標題＋副標＋三欄卡片＋底部總結」 | 依內容選版式（§10） | 目視 |

- **X-01 MUST** 動效只允許 `color`、`background-color`、`border-color` 的轉場，時間 `--duration`；支援 `prefers-reduced-motion`。

## 10. 場景設定檔

各場景繼承上方所有規則，只列出差異。

### 10.1 Dashboard

- 密度優先：表格 14px、列高 36–40px；一頁先放 KPI 列，再放趨勢圖，最後放明細表。
- 每頁一個焦點（C-09）；KPI 主角數字用 `--font-num`（Montserrat 600）。
- 必須顯示資料區間與更新時間（ST-04）；篩選條件常駐在頁首，不藏在選單裡。

### 10.2 小工具（表單、查詢、匯出）

- 單欄表單，寬度 ≤ 480px；主要按鈕在表單最下方左側。
- 結果區與表單之間用 1px 分隔線，不換頁、不用彈出視窗顯示結果。
- 六種狀態（§6）全部要有。

### 10.3 投影片

- 16:9，1920×1080 基準；字級依 §3.3 投影片表。
- 封面與結尾頁用 `--color-deep` 底、`--color-on-deep` 字、`--color-accent-on-deep` 焦點；內頁用 `--color-bg` 底。
- **每一頁依內容獨立選版式**；連續兩頁不得使用相同版式。先寫下每頁的「敘事目的」再選版式：

| 敘事目的 | 版式 |
|---|---|
| 建立主題 | 深色滿版，標題壓在下方 |
| 提出核心問題 | 一句大字＋大量留白 |
| 對照新舊做法 | 細線分隔的兩欄清單 |
| 用一個數字下結論 | 超大數字（`--font-num`）＋右側說明 |
| 呈現趨勢 | 單一圖表佔 8 欄＋右側 4 欄結論 |
| 回顧或比較多項 | 表格 |
| 收尾 | 深色、編號的問題或行動清單 |

- 所有數字使用 Montserrat（T-06）；頁尾寫頁碼與資料來源，20px `--color-muted`。

### 10.4 文件站

- 內文 16px、行寬 ≤ 40em；左側常駐導覽，右側為本頁目錄（寬螢幕時）。
- 程式碼區塊 `--color-surface` 底、`--border`，語法上色只用 tokens（ink、muted、accent、up、warn），不使用霓虹配色。

### 10.5 手機密集操作列

- 組數、重量、次數、RIR 等短數值固定對齊；主要閱讀狀態的列內操作放在同一列，不另開一排按鈕。用細線分列，不用一列一張卡片。
- B-01 的 36／40px 是一般按鈕高度。此場景的列內操作，以及編輯、確認區的按鈕，觸控區至少 44×44 CSS px；圖示本身可以較小。
- 依 B-04，只在動作常見且欄位有清楚標示時用無文字圖示，例如編輯與刪除，每顆按鈕需有可區分的無障礙名稱與可見焦點；不易辨認的操作使用文字。
- 一次編輯一列；表單放在該列下方、可取消且不改原值。錯誤寫明如何改正；刪除先確認，預設聚焦「取消」，結束後把焦點移回原處或相鄰列。
- 用 320px 和 390px 實測，閱讀列不可溢出；可操作範例見展示頁 #mobile-dense。

### 10.6 研究報告｜情境試算

- **RS-01 MUST** 先寫明讀者要回答的問題。只有當切換假設能幫助讀者理解變化或找出限制時才加互動；只有一個結論時，優先使用文字或靜態圖表。
- **RS-02 MUST** 研究輸出只提供結構化資料（元件識別、版本、單位、情境與來源）。由已登錄的固定元件讀取資料、驗證數值及執行版本化公式；報告不得提供可執行腳本、公式字串或任意 HTML。元件不支援時退回靜態摘要或表格。
- **RS-03 MUST** 先提供具名基準及少量具體情境。畫面同時標示假設、結果、變動原因、來源與限制；情境不是公司指引，缺失值不是 0。要能說明為何有些結果不變，而不是只展示變動幅度。
- **RS-04 MUST** 原生按鈕可用鍵盤操作，選取狀態可由輔助科技辨識；結果變動有文字說明，不只靠顏色。保留不依賴 JavaScript 的完整比較表，以供列印、窄螢幕及靜態閱讀。

可操作範例：[營運情境比較](index.html#research-scenarios)。以完全虛構的資料展示供給限制與需求限制如何切換，不載入即時資料。

## 11. 無障礙

- **A-01 MUST** 符合 C-04 的對比度規則。
- **A-02 MUST** 所有可互動元素有可見的焦點樣式（`--focus-ring`），不移除 `outline` 而不給替代。
- **A-03 MUST** 不只用顏色傳達資訊（漲跌加 ▲▼、狀態加文字、圖表加直接標註）。
- **A-04 MUST** 圖表 SVG 加 `role="img"` 與描述資料重點的 `aria-label`。
- **A-05 MUST** 手機寬度（375px）下主要操作可用，表格可水平捲動而不是縮小字級。

## 12. 交付前檢查

### 自動檢查

```bash
node ~/.claude/company/ui-kit/check.js <檔案或資料夾>
```

會抓出：純白／純黑、玻璃擬態、陰影、漸層、超過 2px 的圓角、側邊粗色條、發光、hover 位移、非 token 色值、不在清單內的字體；介面字級不在七級階梯上會列為警告（T-10，投影片字級可在交付說明解釋）。0 個錯誤才能交付；警告需在交付說明解釋。

### 人工檢查（五個問題）

1. 拿掉這個框，資訊的層級還在嗎？
2. 這個效果傳達了什麼資訊？
3. 讀者第一眼會落在哪裡？是不是唯一的焦點？
4. 顏色、字體、字重有沒有超出 tokens？
5. 這一頁（或這個區塊）的版式，是不是跟上一頁一樣？

### 目視驗證

- 實際截圖看過畫面（桌機寬與 375px 手機寬各一次），不能只靠 DOM 量測。
- **灰階測試**：把畫面轉成灰階（瀏覽器開發者工具加 `filter: grayscale(1)`，或展示頁右上的「灰階檢視」），再回答一次人工檢查第 3 題。焦點、按鈕狀態、漲跌、錯誤仍要分得出來；分不出來代表太依賴顏色，要補符號、文字、字重或明暗差。
- **瞇眼測試**：把截圖縮到約 25%，或瞇起眼睛看，3 秒內要能指出唯一的焦點。指不出來，或同時有兩處以上在搶注意力，就先減少強調（字重、焦點色、字級），不是再加強其中一個。灰階測試查的是「是否太依賴顏色」，這項查的是「層級是否成立」，兩項都要做。
- 用英文內容檢查一次版面。

## 13. 外部資源

- UI UX PRO MAX：只作資訊架構、層級、可用性、responsive、無障礙的檢查視角；不採用其色盤、字型、玻璃擬態或模板。
- Magic UI：只作元件行為參考；動效必須符合 X-01，不安裝依賴。
- 任何外部範本與本檔衝突時，以本檔為準。

## 14. 決策紀錄

| 日期 | 決策 | 理由 |
|---|---|---|
| 2026-04-23 | 建立初版 `DESIGN.md` | 在建立網站與產品介面前，先有一份有版本的設計語言 |
| 2026-07-20 | 移入 Claude Code 公司層 | Codex 與 Claude Code 共用同一份設計語言 |
| 2026-12-10 | 改寫為可檢查的 UI Kit 規範；文件為根，展示頁依 tokens.css 呈現 | 讓 AI 產出可驗收、風格統一，並去除常見 AI 味 |
| 2026-12-10 | 配色定案「石與水」：石灰底 #EEEDE8＋深水色 #2B6A7B＋水色 #9FD0DE | 暖灰與冷水色對比協調；水色對比不足，拆成填色與深色兩個角色 |
| 2026-12-10 | 不使用純白、純黑；主要文字對比 10–12:1 | 降低刺眼感，維持柔和但可讀 |
| 2026-12-10 | 漲跌改為紅漲綠跌，並與系統狀態色分開 | 符合華人閱讀習慣；避免紅色同時代表上漲與錯誤 |
| 2026-12-10 | 字體改為 Noto Serif TC／Noto Sans TC／Montserrat，取代 Microsoft JhengHei、Book Antiqua | 跨平台一致、可從 Google Fonts 載入 |
| 2026-12-10 | 投影片所有數字使用 Montserrat；dashboard KPI 主角數字保留襯線 | 同一份簡報數字字體一致；dashboard 保留現行層級做法 |
| 2026-12-10 | 數字千分位、金額預設「元」、日期 yyyy/mm/dd | 統一格式，避免單位誤讀 |
| 2026-12-10 | 錯誤色改為酒紅 #8E2C4A；圖表比較系列加深為 #6E7174；新增 `--font-slide-title` | ui-reviewer 審查：上漲與錯誤同色無法區分、比較系列壓在面積上對比不足、投影片標題中的數字不符 T-06 |
| 2026-12-10 | UI Kit 納入 git repo `personal_UI_Kit`；DESIGN.md 實體檔移入 ui-kit 目錄，原路徑改為 symlink | 讓規範有版本紀錄，並可同步到其他裝置 |
| 2026-12-10 | `Desktop/Claude/DESIGN.md` 改為指向本檔 | 移除重複內容，避免兩份規範分歧 |
| 2026-12-10 | 新增四個互動狀態 token 與 B-05／B-06／F-06；交付前檢查加入灰階測試 | 原規則只寫「hover 只變色」沒寫變成哪個色，AI 會自編色值；參考〈Color for Designers〉的狀態與灰階檢查建議 |
| 2026-12-10 | 下拉選單改為自訂 listbox 元件（F-05、F-07）；新增 C-10；強調列加粗 | 原生下拉面板是系統樣式，風格落差大；灰階測試發現強調列底色與一般列明度差只有 1.10:1 |
| 2026-12-10 | 焦點 KPI 放第一個並放大為 40px（K-03） | 灰階測試發現 accent 色的焦點數字比 ink 色的一般數字淡，焦點層級反轉 |
| 2026-12-11 | 新增發散色階中間色 `--color-up-mid`、`--color-up-light`、`--color-down-light`、`--color-down-mid` | 漲跌幅分階圖（例如成長率 treemap）需要介於 up／down 與 surface 之間的淺色；集中在 tokens 定義，避免各專案自行混色，色塊上 ink 字對比皆 ≥ 4.5 |
| 2026-12-11 | 下跌色改為森林綠 #2B7530，分階色 down-mid／down-light 依同算法重算；surface 改為 #FBFBF7，表格實際套用 surface 底＋細框（TB-01） | 舊橄欖綠在米色底上區別度低；原提案 #2E7D32 對 bg 只有 4.37:1，不足 4.5，故加深同色相。surface 與 bg 原本只差 1.07:1，表格不夠突出 |
| 2026-12-16 | 英文與數字全場景統一為 Montserrat：`--font-serif` 改為 Montserrat → Noto Serif TC；dashboard KPI 主角數字改用 `--font-num` 600；`--font-slide-title` 併入 `--font-serif` | 取代 2026-12-10「dashboard KPI 主角數字保留襯線」的決定；同一畫面英文與數字只用一種字體，各場景一致 |
| 2026-12-17 | T-03 改為依情境選數字寬度：比較與變動的數字用 `tabular-nums`，內文、標題與投影片主角大數字用比例數字 | 原規則只規定哪裡用等寬，未說其他情境；投影片 13cqw 大數字用等寬時「1」兩側空隙明顯 |
| 2026-12-29 | 新增 T-10（介面字級只能用七級，check.js 警告）、T-11（避免孤字）；L-01 補上每行字數；目視驗證加入瞇眼測試 | 字級階梯原本只列數值、沒有強制，展示頁也出現 56px 等階梯外字級；其餘參考外部文章〈到底什么才叫设计？什么才叫“AI 味”？〉（@tutuMochi），只取可檢查的部分 |
