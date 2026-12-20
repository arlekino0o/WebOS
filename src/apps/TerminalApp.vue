<script setup>
import { ref, watch, nextTick, onMounted } from 'vue';
import { apps } from '../core/appRegistry.js';

const props = defineProps({ active: Boolean });
const emit = defineEmits(['open-app']);

const input = ref(null);
const command = ref('');
const lines = ref(['Терминал WebOS', 'Введите help для просмотра команд.']);

const help = `help          Список команд
clear         Очистить экран
date          Текущая дата
time          Текущее время
echo текст    Вывести текст
about         О системе
open имя      Открыть приложение
              Пример: open notes`;

onMounted(() => input.value.focus());

watch(() => props.active, active => {
  if (active) input.value.focus();
  else input.value.blur();
}, { flush: 'post' });

function openApp(name) {
  const app = apps.find(item => item.id === name || item.name.toLowerCase() === name);

  if (!app) {
    lines.value.push('Доступные приложения: ' + apps.map(item => item.id).join(', '));
  } else if (app.id === 'terminal') {
    lines.value.push('Терминал уже открыт.');
  } else {
    emit('open-app', app.id);
  }
}

async function runCommand() {
  const text = command.value.trim();
  command.value = '';
  if (!text) return;

  const word = text.split(' ')[0];
  const argument = text.slice(word.length).trim();
  lines.value.push('$ ' + text);

  switch (word.toLowerCase()) {
    case 'help':
      lines.value.push(help);
      break;
    case 'clear':
      lines.value = [];
      break;
    case 'date':
      lines.value.push(new Date().toLocaleDateString('ru-RU'));
      break;
    case 'time':
      lines.value.push(new Date().toLocaleTimeString('ru-RU'));
      break;
    case 'echo':
      lines.value.push(argument);
      break;
    case 'about':
      lines.value.push('WebOS — учебная веб-система на Vue 3 и Vite.');
      break;
    case 'open':
      openApp(argument.toLowerCase());
      break;
    default:
      lines.value.push('Неизвестная команда. Введите help для справки.');
  }

  await nextTick();
  input.value.scrollIntoView({ block: 'nearest' });
}
</script>

<template>
  <div class="terminal" @click.self="input.focus()">
    <div role="log">{{ lines.join('\n') }}</div>
    <label>
      <span>$</span>
      <input ref="input" v-model="command" aria-label="Команда"
             autocomplete="off" spellcheck="false" @keydown.enter="runCommand" />
    </label>
  </div>
</template>

<style scoped>
.terminal {
  height: 100%;
  overflow: auto;
  padding: 14px;
  border-radius: 8px;
  background: #191c26;
  color: #eef0fa;
  font: 14px/1.5 Menlo, Consolas, monospace;
  cursor: text;
}
[role="log"] {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
label {
  display: flex;
  gap: 8px;
  color: #78ebaf;
}
input {
  flex: 1;
  min-width: 0;
  background: transparent;
  color: inherit;
  border: none;
  outline: none;
}
</style>
