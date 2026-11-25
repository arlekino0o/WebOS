<template>
  <nav class="dock">
    <button
        v-for="app in props.apps"
        :key="app.id"
        :title="app.name"
        class="dock-item"
        @click="openApp(app.id)"
    >
      {{ app.icon }}
    </button>
  </nav>
</template>

<script setup>
const props = defineProps({
  apps: {
    type: Array,
    required: true
  }
});
const emit = defineEmits(['open-app']);

function openApp(appId) {
  emit('open-app', appId);
}
</script>

<style scoped>
.dock {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);

  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;

  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
}

.dock-item {
  width: 48px;
  height: 48px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.15);

  font-size: 26px;
  cursor: pointer;

  transition: transform 0.2s ease;
}

.dock-item:hover {
  transform: translateY(-6px) scale(1.1);
}
</style>