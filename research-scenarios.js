'use strict';

const scenarios = new Map([
  ['base', { label: '基準', capacity: [100, 130], demand: [110, 120] }],
  ['slow', { label: '需求放緩', capacity: [100, 130], demand: [95, 105] }],
  ['limited', { label: '需求與產能下修', capacity: [90, 117], demand: [95, 105] }],
]);

function forecast({ capacity, demand }) {
  if (![capacity, demand].every(list => Array.isArray(list) && list.length === 2 &&
      Array.from(list).every(n => Number.isSafeInteger(n) && n >= 0))) return null;
  return capacity.map((available, i) => ({
    units: Math.min(available, demand[i]),
    limit: available === demand[i] ? '供需相等' : available < demand[i] ? '產能限制' : '需求限制',
  }));
}

if (typeof module !== 'undefined') module.exports = { forecast, scenarios };

if (typeof document !== 'undefined') {
  const controls = document.getElementById('research-controls');
  const output = document.getElementById('research-result');
  if (controls && output) {
    const buttons = [...controls.querySelectorAll('button[data-research]')];
    const format = new Intl.NumberFormat('zh-TW');
    function show(key) {
      const scenario = scenarios.get(key);
      if (!scenario) return;
      const results = forecast(scenario);
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.research === key)));
      output.textContent = !results ? '情境資料缺漏，無法試算。' : scenario.label + '：' +
        results.map((row, i) => '第 ' + (i + 1) + ' 年 ' + format.format(row.units) + ' 件（' + row.limit + '）').join('；') + '。';
    }
    buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.research)));
    show('base');
    controls.hidden = false;
    output.hidden = false;
  }
}
