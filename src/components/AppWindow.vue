<script setup>
import { useDraggable } from '../composables/useDraggable.js';

defineProps({ win: { type: Object, required: true } });
const emit = defineEmits(['close', 'minimize', 'maximize', 'move', 'focus']);
const { startDrag } = useDraggable((x, y) => emit('move', { x, y }));
</script>

<template>
  <section
      class="app-window"
      :class="{ maximized: win.maximized }"
      @mousedown.capture="emit('focus')"
      :style="win.maximized ? null : {
        left: win.x + 'px',
        top: win.y + 'px',
        width: win.width + 'px',
        height: win.height + 'px'
      }"
  >
    <header class="window-header" @mousedown.left="!win.maximized && startDrag($event, win.x, win.y)">
      <div class="window-controls" @mousedown.stop>
        <button class="close" title="Закрыть" @click="emit('close')"></button>
        <button class="minimize" title="Свернуть в Dock" @click="emit('minimize')"></button>
        <button class="maximize" :title="win.maximized ? 'Восстановить размер' : 'Развернуть на весь экран'"
                @click="emit('maximize')"></button>
      </div>
      <span class="window-title">{{ win.title }}</span>
    </header>

    <div class="window-content">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.app-window {
  position: absolute;

  display: flex;
  flex-direction: column;

  background: var(--panel);
  color: light-dark(#222, #f3f3f5);

  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  overflow: hidden;
}

.app-window.maximized {
  inset: 0;
  z-index: 1001;
  border: none;
  border-radius: 0;
}

.window-header {
  position: relative;

  display: flex;
  align-items: center;

  height: 36px;
  flex-shrink: 0;
  padding: 0 12px;

  background: light-dark(#e8e8ed, #303036);
  border-bottom: 1px solid var(--divider);

  user-select: none;
}

.window-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.window-controls button {
  width: 12px;
  height: 12px;

  border: none;
  border-radius: 50%;

  transition: filter 0.2s;
}

.close {
  background: #ff6059;
}

.minimize {
  background: #ffbd2e;
}

.maximize {
  background: #28c840;
}

.window-controls button:hover {
  filter: brightness(0.85);
  transition: transform 0.2s ease;
  transform: scale(1.1);
}

.window-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);

  font-size: 13px;
  font-weight: 600;

  pointer-events: none;
}

.window-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 16px;
}
</style>
