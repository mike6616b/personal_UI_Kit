#!/usr/bin/env node
// UI Kit 規則檢查：掃描 HTML／CSS 中違反 ~/.claude/DESIGN.md §9 禁用清單的寫法。
// 用法：node check.js <檔案或資料夾> [...]
// 只檢查 CSS 範圍（.css 檔、<style> 區塊、style="" 屬性、SVG fill／stroke 屬性），不檢查一般文字內容。
// 結束碼：有錯誤為 1，否則為 0。
const fs = require('fs');
const path = require('path');

const TOKENS_FILE = path.join(__dirname, 'tokens.css');
const tokenHex = new Set(
  (fs.readFileSync(TOKENS_FILE, 'utf8').match(/#[0-9a-f]{6}\b/gi) || []).map(h => h.toUpperCase())
);
// 介面字級階梯（T-10），直接讀 tokens.css 的 --text-*
const TEXT_SCALE = new Set(
  [...fs.readFileSync(TOKENS_FILE, 'utf8').matchAll(/--text-[\w-]+\s*:\s*(\d+(?:\.\d+)?)px/g)].map(m => parseFloat(m[1]))
);
const FONT_OK = ['montserrat', 'noto serif tc', 'noto sans tc', 'inherit', 'ui-monospace', 'monospace', 'sf mono', 'menlo'];

function collectFiles(p, out) {
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    for (const n of fs.readdirSync(p)) {
      if (n === 'node_modules' || n.startsWith('.')) continue;
      collectFiles(path.join(p, n), out);
    }
  } else if (/\.(html?|css|scss)$/i.test(p) && path.resolve(p) !== TOKENS_FILE) {
    out.push(p);
  }
  return out;
}

// 回傳 [{start, text}]：檔案中屬於 CSS 的片段與起始位置
function cssRegions(src, file) {
  if (/\.(css|scss)$/i.test(file)) return [{ start: 0, text: src }];
  const regions = [];
  const add = re => { let m; while ((m = re.exec(src))) regions.push({ start: m.index + m[0].indexOf(m[1]), text: m[1] }); };
  // <style data-check-ignore> 只在 ui-kit 目錄內有效（展示頁的「不這樣做」反例）；其他檔案一律檢查
  const allowIgnore = path.resolve(file).startsWith(__dirname + path.sep);
  add(allowIgnore ? /<style(?![^>]*data-check-ignore)[^>]*>([\s\S]*?)<\/style>/gi : /<style[^>]*>([\s\S]*?)<\/style>/gi);
  add(/\sstyle="([^"]*)"/gi);
  add(/\s(?:fill|stroke)="([^"]*)"/gi);
  return regions;
}

const RULES = [
  { id: 'C-01', level: 'error', re: /#fff(?:fff)?\b|(?<![\w-])white(?![\w-])|rgba?\(\s*255\s*,\s*255\s*,\s*255/gi, msg: '純白' },
  { id: 'C-02', level: 'error', re: /#000(?:000)?\b|(?<![\w-])black(?![\w-])|rgba?\(\s*0\s*,\s*0\s*,\s*0\s*[,)]/gi, msg: '純黑' },
  { id: 'X-glass', level: 'error', re: /backdrop-filter\s*:/gi, msg: '玻璃擬態（backdrop-filter）' },
  { id: 'X-shadow', level: 'error', re: /box-shadow\s*:\s*(?!none)[^;"}]+|drop-shadow\(/gi, msg: '陰影' },
  { id: 'X-glow', level: 'error', re: /text-shadow\s*:\s*(?!none)|filter\s*:\s*blur\(/gi, msg: '發光／模糊' },
  { id: 'X-gradient', level: 'error', re: /(?:repeating-)?(?:linear|radial|conic)-gradient\(/gi, msg: '漸層' },
  { id: 'L-03', level: 'error', re: /border-(?:left|inline-start)(?:-width)?\s*:\s*(?:[2-9]|\d{2,})(?:\.\d+)?px/gi, msg: '側邊粗色條（border-left ≥ 2px）' },
  { id: 'C-03', level: 'error', re: /(?:hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi, msg: '非 token 色值（色彩函式）' },
];

function lineOf(src, idx) { return src.slice(0, idx).split('\n').length; }

function check(file) {
  const src = fs.readFileSync(file, 'utf8');
  const issues = [];
  const push = (level, id, idx, msg) => issues.push({ level, id, line: lineOf(src, idx), msg });

  for (const reg of cssRegions(src, file)) {
    const t = reg.text;
    for (const r of RULES) {
      r.re.lastIndex = 0; let m;
      while ((m = r.re.exec(t))) push(r.level, r.id, reg.start + m.index, `${r.msg}：${m[0].trim()}`);
    }
    // 圓角 > 2px、百分比，或 --radius 以外的變數
    let m; const rad = /border(?:-[a-z]+)*-radius\s*:\s*([^;"}]+)/gi;
    while ((m = rad.exec(t))) {
      const v = m[1].trim();
      const bad = v.split(/[\s\/]+/).some(x => {
        if (/^var\(--radius\)$/.test(x)) return false;
        if (/^var\(/.test(x) || /%$/.test(x)) return true;
        const n = parseFloat(x); if (isNaN(n)) return false;
        const px = /r?em$/.test(x) ? n * 16 : n;
        return px > 2;
      });
      if (bad) push('error', 'B-01', reg.start + m.index, `圓角超過 2px：${v}`);
    }
    // 字級小於 12px
    const fs12 = /font-size\s*:\s*(\d+(?:\.\d+)?)px/gi;
    while ((m = fs12.exec(t))) if (parseFloat(m[1]) < 12) push('warn', 'T-07', reg.start + m.index, `字級小於 12px：${m[0]}`);
    // 字級不在階梯上（同一行註明「T-10 例外」者略過）
    const fsz = /(?<![\w-])font(?:-size)?\s*:\s*(?:[^;{}"]*?\s)?(\d*\.?\d+)(px|rem)(?![\w.])/gi;
    while ((m = fsz.exec(t))) {
      const n = parseFloat(m[1]) * (m[2].toLowerCase() === 'rem' ? 16 : 1);
      if (n < 12 || TEXT_SCALE.has(n)) continue; // 小於 12px 由 T-07 回報
      const eol = t.indexOf('\n', m.index);
      if (/T-10 例外/.test(t.slice(t.lastIndexOf('\n', m.index) + 1, eol < 0 ? t.length : eol))) continue;
      push('warn', 'T-10', reg.start + m.index, `字級不在階梯上：${m[0].trim()}`);
    }
    // 具名色
    const NAMED = /^(?:red|blue|green|purple|cyan|aqua|magenta|fuchsia|lime|yellow|orange|pink|violet|indigo|teal|navy|gray|grey|silver|gold|maroon|olive)$/i;
    const decl = /(?:^|[;{\s])(?:color|background(?:-color)?|fill|stroke|outline(?:-color)?|border(?:-[a-z]+)*)\s*:\s*([^;"}]*)/gi;
    while ((m = decl.exec(t))) for (const w of m[1].split(/[\s,()]+/)) if (NAMED.test(w)) push('error', 'C-03', reg.start + m.index, `具名色：${w}`);
    if (NAMED.test(t.trim())) push('error', 'C-03', reg.start, `具名色：${t.trim()}`);
    // hover 位移
    const hov = /:hover[^{]*\{([^}]*)\}/gi;
    while ((m = hov.exec(t))) if (/transform\s*:/.test(m[1])) push('error', 'X-01', reg.start + m.index, 'hover 使用 transform');
    // 非 token 色值
    const hex = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi;
    while ((m = hex.exec(t))) {
      let h = m[0].toUpperCase();
      if (h.length === 5 || h.length === 9) { push('error', 'C-03', reg.start + m.index, `帶透明度的非 token 色值：${m[0]}`); continue; }
      if (h.length === 4) h = '#' + h.slice(1).split('').map(c => c + c).join('');
      if (h === '#FFFFFF' || h === '#000000') continue; // 已由 C-01／C-02 回報
      if (!tokenHex.has(h)) push('error', 'C-03', reg.start + m.index, `非 token 色值：${m[0]}`);
    }
    const rgba = /rgba?\([^)]*\)/gi;
    while ((m = rgba.exec(t))) {
      if (/^rgba?\(\s*(255\s*,\s*255\s*,\s*255|0\s*,\s*0\s*,\s*0)\b/i.test(m[0])) continue;
      if (!/^rgba\(\s*31\s*,\s*53\s*,\s*64/i.test(m[0])) push('error', 'C-03', reg.start + m.index, `非 token 的 rgb 色值：${m[0]}`);
    }
    // 字體
    const ff = /font-family\s*:\s*([^;}]+)/gi; // 片段已限定在 CSS 範圍內，引號開頭的堆疊也要能抓到
    while ((m = ff.exec(t))) {
      const first = m[1].split(',')[0].trim().replace(/^["']|["']$/g, '').toLowerCase();
      if (first.startsWith('var(--font-')) continue;
      if (!FONT_OK.includes(first)) push('error', 'T-01', reg.start + m.index, `字體不在清單內：${m[1].trim()}`);
      else if (first === 'noto serif tc' || first === 'noto sans tc') push('error', 'T-06', reg.start + m.index, `英文與數字要走 Montserrat：堆疊要以 Montserrat 開頭，或改用 var(--font-*)：${m[1].trim()}`);
    }
    // transition 只允許顏色類屬性
    const tr = /transition\s*:\s*([^;"}]+)/gi;
    while ((m = tr.exec(t))) {
      const props = m[1].split(',').map(s => s.trim().split(/\s+/)[0]);
      if (props.some(p => !['color', 'background-color', 'border-color', 'none'].includes(p)))
        push('warn', 'X-01', reg.start + m.index, `transition 含顏色以外的屬性：${m[1].trim()}`);
    }
  }
  // SVG 內的漸層、陰影、模糊，以及大圓角
  const svgFx = /<(?:linearGradient|radialGradient)\b|<fe(?:DropShadow|GaussianBlur)\b/gi; let s2;
  while ((s2 = svgFx.exec(src))) push('error', 'X-svg', s2.index, `SVG 漸層／陰影／模糊：${s2[0]}`);
  const rx = /\s(?:rx|ry)="(\d+(?:\.\d+)?)"/gi;
  while ((s2 = rx.exec(src))) if (parseFloat(s2[1]) > 2) push('warn', 'B-01', s2.index, `SVG 圓角大於 2：${s2[0].trim()}`);
  return issues;
}

const targets = process.argv.slice(2);
if (!targets.length) { console.error('用法：node check.js <檔案或資料夾> [...]'); process.exit(2); }
let errors = 0, warns = 0;
for (const f of targets.flatMap(t => collectFiles(t, []))) {
  const issues = check(f);
  for (const i of issues) {
    console.log(`${f}:${i.line}  ${i.level === 'error' ? '錯誤' : '警告'}  [${i.id}] ${i.msg}`);
    i.level === 'error' ? errors++ : warns++;
  }
}
console.log(`\n${errors} 個錯誤，${warns} 個警告`);
process.exit(errors ? 1 : 0);
