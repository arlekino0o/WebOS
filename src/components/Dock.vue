<script setup>
defineProps({ apps: Array, minimizedIds: Array });
defineEmits(['open-app']);
</script>

<template>
  <nav class="dock">
    <button
        v-for="app in apps"
        :key="app.id"
        :title="app.name"
        class="dock-item"
        :class="{ minimized: minimizedIds.includes(app.id) }"
        @click="$emit('open-app', app.id)"
    >
      {{ app.icon }}
    </button>
  </nav>
</template>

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

  background: light-dark(#ffffff26, #17171b99);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
}

.dock-item {
  position: relative;
  width: var(--dock-size);
  height: var(--dock-size);

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.15);

  font-size: calc(var(--dock-size) * 0.54);
  cursor: pointer;

  transition: transform 0.2s ease;
}

.dock-item.minimized::after {
  content: '';
  position: absolute;
  bottom: -7px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #ffcd52;
  box-shadow: 0 0 2px #0006;
}

.dock-item:hover {
  transform: translateY(-6px) scale(1.1);
}
</style>
