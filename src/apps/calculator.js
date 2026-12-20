const operations = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
};

export const symbols = { '*': '×', '/': '÷', '-': '−', '.': ',' };

export function initialState() {
  return { entry: '0', pending: null, repeat: null, expression: '', mode: 'result' };
}

export function format(value) {
  return String(value).replace('.', ',').replaceAll('-', '−');
}

function rounded(value) {
  return String(Number(value.toPrecision(12)));
}

function error(message) {
  return { ...initialState(), error: message };
}

function evaluate(left, op, right) {
  if (op === '/' && right === 0) return error('Деление на ноль');
  const result = operations[op](left, right);
  if (!Number.isFinite(result)) return error('Переполнение');
  return {
    ...initialState(),
    entry: rounded(result),
    expression: `${format(left)} ${symbols[op] ?? op} ${format(right)} =`,
    repeat: { op, right },
  };
}

function enterDigit(state, key) {
  let text = state.mode === 'typing' ? state.entry : '0';
  if (key === '.') {
    if (text.includes('.')) return state;
  } else {
    const digits = text.replace('-', '').replace('.', '');
    if (digits.length >= 12) return state;
    if (text === '0') text = '';
    if (text === '-0') text = '-';
  }
  return { ...initialState(), entry: text + key, pending: state.pending, mode: 'typing' };
}

function chooseOperation(state, key) {
  let current = state;
  const { pending, mode, entry } = state;
  if (pending && mode !== 'waiting') {
    current = evaluate(pending.left, pending.op, Number(entry));
    if (current.error) return current;
  }
  return {
    ...initialState(),
    entry: current.entry,
    mode: 'waiting',
    pending: { left: Number(current.entry), op: key },
  };
}

export function press(state, key) {
  if (key === 'AC') return initialState();
  if (key.length === 1 && '0123456789.'.includes(key)) return enterDigit(state, key);
  if (state.error) return state;
  if (Object.hasOwn(operations, key)) return chooseOperation(state, key);

  const { entry, pending, repeat, mode } = state;
  if (key === 'Backspace') {
    if (mode !== 'typing') return state;
    const text = entry.slice(0, -1);
    return { ...state, entry: !text || text === '-' ? '0' : text };
  }

  const value = Number(entry);
  if (key === '±') {
    const text = mode === 'waiting' ? '0' : entry;
    return {
      ...initialState(), pending,
      entry: text.startsWith('-') ? text.slice(1) : '-' + text,
      mode: text.includes('e') ? 'result' : 'typing',
    };
  }

  if (key === '%') {
    let base = 1;
    if (pending?.op === '+' || pending?.op === '-') base = pending.left;
    const result = base * (value / 100);
    if (!Number.isFinite(result)) return error('Переполнение');
    return { ...initialState(), pending, entry: rounded(result) };
  }

  if (key === '=') {
    if (pending) return evaluate(pending.left, pending.op, value);
    if (repeat) return evaluate(value, repeat.op, repeat.right);
    return state;
  }

  return state;
}
