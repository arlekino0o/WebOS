<script setup>
import { computed, onMounted, onUnmounted, provide, ref } from 'vue';
import { useSettings, wallpapers } from './composables/useSettings.js';
import Desktop from './components/Desktop.vue';
import MenuBar from './components/MenuBar.vue';

const preferences = useSettings();
provide('preferences', preferences);
const { settings } = preferences;

const now = ref(new Date());
const time = computed(() => now.value.toLocaleTimeString('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
  second: settings.seconds ? '2-digit' : undefined,
  hour12: !settings.clock24,
}));
const date = computed(() => now.value.toLocaleDateString('ru-RU', {
  weekday: 'short', day: 'numeric', month: 'short',
}));

provide('clock', { now, time });

let timer;
onMounted(() => {
  timer = setInterval(() => { now.value = new Date(); }, 1000);
});
onUnmounted(() => clearInterval(timer));
</script>

<template>
  <div class="webos" :data-theme="settings.theme" :style="{ '--dock-size': settings.dockSize + 'px' }">
    <Desktop :style="{ background: wallpapers[settings.wallpaper] }" />
    <MenuBar
        :date="settings.showDate ? date : ''"
        :time="time"
        @toggle-clock="settings.clock24 = !settings.clock24"
    />

    <RouterView v-slot="{ Component }">
      <KeepAlive include="DesktopPage">
        <component :is="Component" />
      </KeepAlive>
    </RouterView>
  </div>
</template>

<style scoped>
.webos[data-theme="dark"] { color-scheme: dark; }
.webos[data-theme="system"] { color-scheme: light dark; }
.webos {
  --panel: light-dark(#fff, #242429);
  --surface: light-dark(#f2f2f5, #34343b);
  --divider: light-dark(#e2e2e7, #484850);
  --muted: light-dark(#656568, #bebec7);
  --danger: light-dark(#b42c28, #ff938b);
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
