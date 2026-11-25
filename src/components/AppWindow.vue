<script setup>
import { useDraggable } from '../composables/useDruggable.js';

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  x: {
    type: Number,
    required: true
  },
  y: {
    type: Number,
    required: true
  },
  width: {
    type: Number,
    required: true
  },
  height: {
    type: Number,
    required: true
  }
});

const {startDrag} = useDraggable((x, y) => {
  emit('move', x, y);
});

function closeWindow() {
  emit('close');
}


const emit = defineEmits(['close', 'move']);
</script>

<template>
  <section
      class="app-window"
      :style="{
        left: props.x + 'px',
        top: props.y + 'px',
        width: props.width + 'px',
        height: props.height + 'px'
    }"
  >
    <header
        class="window-header"
        @mousedown="startDrag($event, props.x, props.y)"
    >
      <div class="window-controls">
        <button
            class="close"
            @click="closeWindow"
            @mousedown.stop
        ></button>
        <button class="minimize" @mousedown.stop></button>
        <button class="maximize" @mousedown.stop></button>
      </div>

      <span class="window-title">
        {{ props.title }}
      </span>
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

  background: #ffffff;
  color: #222222;

  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  overflow: hidden;
  z-index: 10;
}

.window-header {
  position: relative;

  display: flex;
  align-items: center;

  height: 36px;
  flex-shrink: 0;
  padding: 0 12px;

  background: #e8e8ed;
  border-bottom: 1px solid #d5d5da;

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