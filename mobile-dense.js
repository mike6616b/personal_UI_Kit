(() => {
  const $ = id => document.getElementById(id);
  const original = [
    { id: 1, weight: 42.5, reps: 12, rir: 3 },
    { id: 2, weight: 45, reps: 10, rir: 2 },
    { id: 3, weight: 45, reps: 8, rir: 1 }
  ];
  const fields = [
    { key: 'weight', label: '重量 kg', mode: 'decimal', max: 999.99, pattern: /^\d{1,3}(?:\.\d{1,2})?$/, hint: '重量請填 0～999.99 公斤，最多兩位小數。' },
    { key: 'reps', label: '次數', mode: 'numeric', min: 1, max: 99, pattern: /^\d{1,2}$/, hint: '次數請填 1～99 的整數。' },
    { key: 'rir', label: 'RIR', mode: 'numeric', max: 10, pattern: /^\d{1,2}$/, hint: 'RIR 請填 0～10 的整數。' }
  ];
  const icons = {
    edit: '<path d="M4 16l1-4L15 2l4 4L9 16l-5 1zM13 4l4 4"/>',
    delete: '<path d="M4 6h12M8 6V3h4v3M6 6l1 11h6l1-11M9 9v5m2-5v5"/>'
  };
  const list = $('workout-rows'), status = $('workout-status'), dialog = $('workout-dialog');
  let rows, editing = null, pending = null;

  function icon(kind, number) {
    const name = (kind === 'edit' ? '編輯' : '刪除') + '第 ' + number + ' 組';
    return '<button class="workout-icon" type="button" data-workout-action="' + kind +
      '" aria-label="' + name + '" title="' + name + '"' + (editing !== null ? ' disabled' : '') +
      '><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false">' +
      icons[kind] + '</svg></button>';
  }

  function render() {
    list.innerHTML = rows.map((row, index) => {
      const number = index + 1;
      const values = [number, row.weight, row.reps, row.rir];
      const cells = values.map(value => '<span role="cell" class="num">' + value + '</span>').join('');
      const summary = '<div class="workout-row" role="row" data-workout-id="' + row.id + '">' + cells +
        '<div class="workout-actions" role="cell">' + icon('edit', number) + icon('delete', number) + '</div></div>';
      if (editing !== row.id) return summary;
      const inputs = fields.map(field => '<label>' + field.label + '<input name="' + field.key +
        '" inputmode="' + field.mode + '" value="' + row[field.key] +
        '" aria-describedby="workout-edit-error" required></label>').join('');
      return summary + '<div role="row"><div role="cell" aria-colspan="5"><form class="workout-edit" novalidate aria-label="編輯第 ' + number +
        ' 組"><div class="workout-fields">' + inputs + '</div><p id="workout-edit-error" class="workout-error" role="alert"></p>' +
        '<div class="workout-controls"><button type="submit" class="btn primary">儲存</button>' +
        '<button type="button" class="btn secondary" data-workout-action="cancel">取消</button></div></form></div></div>';
    }).join('');
    if (!rows.length) list.innerHTML = '<div role="row"><div role="cell" aria-colspan="5" class="workout-edit small muted">沒有訓練組數。可重設示範。</div></div>';
  }

  function focusAction(id, action = 'edit') {
    (list.querySelector('[data-workout-id="' + id + '"] [data-workout-action="' + action + '"]') || $('workout-reset')).focus();
  }

  function reset(announce) {
    rows = original.map(row => ({ ...row }));
    editing = null;
    render();
    if (announce) status.textContent = '已重設示範。';
  }

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-workout-action]');
    if (!button) return;
    const action = button.dataset.workoutAction;
    if (action === 'cancel') {
      const id = editing;
      editing = null;
      render();
      focusAction(id);
      status.textContent = '已取消編輯，原值未變更。';
      return;
    }
    const id = Number(button.closest('[data-workout-id]').dataset.workoutId);
    if (action === 'edit') {
      editing = id;
      status.textContent = '';
      render();
      list.querySelector('input').focus();
    } else {
      const index = rows.findIndex(row => row.id === id);
      pending = { id, index };
      $('workout-confirm-title').textContent = '刪除第 ' + (index + 1) + ' 組？';
      dialog.returnValue = '';
      dialog.showModal();
    }
  });

  list.addEventListener('submit', event => {
    const form = event.target;
    if (!form.matches('.workout-edit')) return;
    event.preventDefault();
    const error = $('workout-edit-error');
    const values = {};
    form.querySelectorAll('input').forEach(input => input.removeAttribute('aria-invalid'));
    for (const field of fields) {
      const input = form.elements.namedItem(field.key);
      const inputValue = input.value.trim().replace(',', '.');
      const value = Number(inputValue);
      if (!field.pattern.test(inputValue) || value < (field.min || 0) || value > field.max) {
        input.setAttribute('aria-invalid', 'true');
        error.textContent = field.hint;
        input.focus();
        return;
      }
      values[field.key] = value;
    }
    const id = editing;
    const index = rows.findIndex(row => row.id === id);
    rows[index] = { id, ...values };
    editing = null;
    render();
    focusAction(id);
    status.textContent = '已儲存第 ' + (index + 1) + ' 組。';
  });

  dialog.addEventListener('close', () => {
    if (!pending) return;
    const { id, index } = pending;
    pending = null;
    if (dialog.returnValue !== 'delete') {
      focusAction(id, 'delete');
      return;
    }
    rows.splice(index, 1);
    const adjacent = rows[Math.min(index, rows.length - 1)];
    render();
    focusAction(adjacent?.id);
    status.textContent = '已刪除第 ' + (index + 1) + ' 組。';
  });

  $('workout-reset').addEventListener('click', () => reset(true));
  reset(false);
})();
