<script setup>
import Desktop from './components/Desktop.vue';
import MenuBar from './components/MenuBar.vue';
import Dock from './components/Dock.vue';

import { apps } from './core/appRegistry.js';

function handleOpenApp(appId) {
  console.log('Приложение открывается:', appId);
}
</script>

<template>
  <div class="webos">
    <Desktop />
    <MenuBar />
    <Dock
        :apps="apps"
        @open-app="handleOpenApp"
    />
  </div>
</template>

<style scoped>
.webos {
  position: relative;
  width: 100%;
  height: 100%;


}

</style>