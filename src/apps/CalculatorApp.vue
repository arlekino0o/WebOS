<script setup>
import { computed, onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue';
import { format, initialState, press, symbols } from './calculator.js';

const props = defineProps({ active: Boolean });
const state = ref(initialState());
const keys = [
  'AC', '±', '%', '/',
  '7', '8', '9', '*',
  '4', '5', '6', '-',
  '1', '2', '3', '+',
  '0', '.', '=',
];
const shortcuts = { Enter: '=', Escape: 'AC', Delete: 'AC', ',': '.' };
const display = computed(() => state.value.error || format(state.value.entry));
const expression = computed(() => {
  const { pending, expression } = state.value;
  return pending ? format(pending.left) + ' ' + (symbols[pending.op] ?? pending.op) : expression;
});

function input(key) {
  state.value = press(state.value, key);
}

function onKeydown(event) {
  if (!props.active || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  if (event.target.closest('input, textarea, [contenteditable="true"]')) return;
  const key = shortcuts[event.key] ?? event.key;
  if (!keys.includes(key) && key !== 'Backspace') return;
  event.preventDefault();
  input(key);
}

function enableKeyboard() {
  window.addEventListener('keydown', onKeydown);
}
onMounted(enableKeyboard);
onActivated(enableKeyboard);
onDeactivated(() => window.removeEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <div class="calculator">
    <div class="history">
      <span>{{ expression }}</span>
      <button title="Удалить цифру" @click="input('Backspace')">⌫</button>
    </div>
    <output :class="{ small: display.length > 10, error: state.error }">{{ display }}</output>
    <div class="keypad">
      <button v-for="key in keys" :key="key"
              :class="{
                operator: '+-*/='.includes(key),
                selected: state.pending?.op === key && state.mode === 'waiting',
                zero: key === '0'
              }"
              @click="input(key)">
        {{ symbols[key] ?? key }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.calculator {
  display: flex;
  flex-direction: column;
  max-width: 440px;
  height: 100%;
  min-height: 290px;
  max-height: 620px;
  margin: auto;
  font-variant-numeric: tabular-nums;
}
.history {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  color: var(--muted);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.history button {
  background: transparent;
  color: inherit;
  font-size: 18px;
  padding: 2px 6px;
}
output {
  text-align: right;
  font-size: 42px;
  line-height: 52px;
  font-weight: 400;
  margin-bottom: 12px;
}
.small { font-size: 23px; }
.error { color: var(--danger); }
.keypad {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: 7px;
}
button {
  background: var(--surface);
  color: inherit;
  border: none;
  border-radius: 12px;
  font-size: 21px;
  transition: filter .12s, transform .12s;
}
.keypad button:nth-child(-n+3) { background: var(--divider); font-size: 18px; }
.operator { color: #222; background: #ffac36; font-size: 25px; }
.selected { box-shadow: inset 0 0 0 2px #ad5b00; background: #ffda9d; }
.zero { grid-column: span 2; }
button:hover { filter: brightness(.94); }
button:active { transform: scale(.94); filter: brightness(.86); }
</style>
