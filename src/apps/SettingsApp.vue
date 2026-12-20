<script setup>
import { inject } from 'vue';
import { themes, wallpapers } from '../composables/useSettings.js';

const { settings, warning, reset } = inject('preferences');

const switches = {
  clock24: '24-часовой формат',
  seconds: 'Показывать секунды',
  showDate: 'Показывать дату',
};
</script>

<template>
  <div class="settings">
    <h2>Оформление</h2>
    <div class="group">
      <div class="row">
        Тема
        <div class="themes" role="group" aria-label="Тема">
          <button v-for="(label, id) in themes" :key="id"
                  :aria-pressed="settings.theme === id" @click="settings.theme = id">
            {{ label }}
          </button>
        </div>
      </div>
      <div class="row">
        Обои
        <div class="wallpapers" role="group" aria-label="Обои">
          <button v-for="(background, name) in wallpapers" :key="name"
                  :title="name" :style="{ background }" :aria-pressed="settings.wallpaper === name"
                  @click="settings.wallpaper = name"></button>
        </div>
      </div>
      <label class="row">
        Размер иконок Dock
        <input v-model.number="settings.dockSize" type="range" min="36" max="64" />
        <span>{{ settings.dockSize }} px</span>
      </label>
    </div>

    <h2>Дата и время</h2>
    <div class="group">
      <label v-for="(label, field) in switches" :key="field" class="row">
        {{ label }}
        <input v-model="settings[field]" type="checkbox" role="switch" />
      </label>
    </div>

    <footer>
      <span role="status">{{ warning }}</span>
      <button @click="reset">Сбросить настройки</button>
    </footer>
  </div>
</template>

<style scoped>
.settings {
  max-width: 580px;
  margin: auto;
  font-size: 13px;
  accent-color: #2276df;
}
h2 { font-size: 14px; margin: 0 0 7px 3px; }
.group {
  padding: 0 12px;
  background: var(--surface);
  border-radius: 12px;
  margin-bottom: 14px;
}
.row, footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.row { min-height: 39px; padding: 7px 0; }
.row + .row { border-top: 1px solid var(--divider); }
button, input { cursor: pointer; }
button {
  background: transparent;
  color: inherit;
  border: none;
  padding: 5px 10px;
  border-radius: 6px;
}
button:hover { background-color: var(--divider); }
.themes, .wallpapers { display: flex; }
.themes { background: var(--divider); padding: 2px; border-radius: 8px; }
.themes [aria-pressed="true"] { background: var(--panel); box-shadow: 0 1px 3px #0003; }
.wallpapers { gap: 10px; padding: 3px; }
.wallpapers button { width: 43px; height: 27px; }
.wallpapers button:hover { filter: brightness(1.25); }
.wallpapers [aria-pressed="true"] { outline: 2px solid #3689ef; outline-offset: 2px; }
input[type="range"] { margin-left: auto; width: 165px; }
input[type="checkbox"] {
  appearance: none;
  background: light-dark(#bcbcc3, #656570);
  border-radius: 12px;
  width: 34px;
  padding: 2px;
}
input[type="checkbox"]::before {
  content: '';
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 3px #0003;
}
input:checked { background: #2276df; }
input:checked::before { transform: translateX(14px); }
footer { font-size: 12px; }
footer button { background: var(--surface); white-space: nowrap; }
</style>
