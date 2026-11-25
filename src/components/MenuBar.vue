<template>
  <header class="menu-bar">
    <div class="menu-left">
      <span class="logo">webOS</span>
    </div>
    <div class="menu-right">
      <span>{{ date }}</span>
      <span @click="changeTime">{{ time }}</span>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const time = ref('');
const date = ref('');
const is24Hour = ref(true);
let timer;

function updateClock() {
  const now = new Date();

  time.value = now.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: !is24Hour.value,
  });

  date.value = now.toLocaleDateString('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
}
onMounted(() => {
  updateClock();
  setInterval(updateClock, 1000);
});
onUnmounted(() => {
  clearTimeout(timer);
})

function toggleTimeFormat() {
  is24Hour.value = !is24Hour.value;
  updateClock();
}
</script>

<style scoped>
.menu-bar {
  position: absolute;
  top: 0;
  left: 0;

  width: 100%;
  height: 32px;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;

  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  font-size: 13px;
  user-select: none;
}

.menu-left,
.menu-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  font-weight: 700;
}
</style>