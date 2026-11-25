<script setup>
import Desktop from './components/Desktop.vue';
import MenuBar from './components/MenuBar.vue';
import Dock from './components/Dock.vue';
import AppWindow from './components/AppWindow.vue';

import { apps } from './core/appRegistry.js';
import { useWindowManager } from './composables/useWindowManager.js';

const {
  windows,
  openWindow,
  closeWindow,
  moveWindow
} = useWindowManager();

</script>

<template>
  <div class="webos">
    <Desktop />
    <MenuBar />

    <AppWindow
        v-for="win in windows"
        :key="win.id"
        :title="win.title"
        :x="win.x"
        :y="win.y"
        :width="win.width"
        :height="win.height"
        @close="closeWindow(win.id)"
        @move="(x, y) => moveWindow(win.id, x, y)"
    >
      <h1>{{ win.title }}</h1>
    </AppWindow>

    <Dock
        :apps="apps"
        @open-app="openWindow"
    />
  </div>
</template>

<style scoped>
.webos {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>