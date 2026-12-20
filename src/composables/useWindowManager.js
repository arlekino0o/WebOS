import { computed, ref } from 'vue';
import { apps } from '../core/appRegistry.js';

export function useWindowManager() {
  const windows = ref([]);
  const activeWindow = computed(() => windows.value.findLast(win => !win.minimized));
  const minimizedIds = computed(() => windows.value.filter(win => win.minimized).map(win => win.id));

  function focusWindow(win) {
    win.minimized = false;
    if (win === activeWindow.value) return;

    windows.value = windows.value.filter(item => item !== win);
    windows.value.push(win);
  }

  function openWindow(id) {
    const existing = windows.value.find(win => win.id === id);
    if (existing) {
      focusWindow(existing);
      return;
    }

    const app = apps.find(item => item.id === id);
    if (!app) return;

    const offset = windows.value.length * 30;
    windows.value.push({
      id,
      title: app.name,
      x: 100 + offset,
      y: 100 + offset,
      width: app.width ?? 500,
      height: app.height ?? 350,
      minimized: false,
      maximized: false,
    });
  }

  function closeWindow(win) {
    windows.value = windows.value.filter(item => item !== win);
  }

  return { windows, activeWindow, minimizedIds, openWindow, closeWindow, focusWindow };
}
