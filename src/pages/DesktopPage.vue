<script setup>
import SettingsApp from '../apps/SettingsApp.vue';
import Dock from '../components/Dock.vue';
import AppWindow from '../components/AppWindow.vue';
import NotesApp from '../apps/NotesApp.vue';
import CalculatorApp from '../apps/CalculatorApp.vue';
import TerminalApp from '../apps/TerminalApp.vue';
import WeatherApp from '../apps/WeatherApp.vue';

import { apps } from '../core/appRegistry.js';
import { useWindowManager } from '../composables/useWindowManager.js';

const { windows, activeWindow, minimizedIds, openWindow, closeWindow, focusWindow } = useWindowManager();

function openFromTerminal(id) {
  activeWindow.value.maximized = false;
  openWindow(id);
}
</script>

<template>
  <main>
    <AppWindow
        v-for="win in windows"
        v-show="!win.minimized"
        :key="win.id"
        :win="win"
        @close="closeWindow(win)"
        @minimize="win.minimized = true"
        @maximize="win.maximized = !win.maximized"
        @move="position => Object.assign(win, position)"
        @focus="focusWindow(win)"
    >
      <NotesApp v-if="win.id === 'notes'" />
      <WeatherApp v-else-if="win.id === 'weather'" />
      <SettingsApp v-else-if="win.id === 'settings'" />
      <TerminalApp v-else-if="win.id === 'terminal'" :active="win === activeWindow" @open-app="openFromTerminal" />
      <CalculatorApp v-else-if="win.id === 'calculator'" :active="win === activeWindow" />
    </AppWindow>

    <Dock :apps="apps" :minimized-ids="minimizedIds" @open-app="openWindow" />
  </main>
</template>
