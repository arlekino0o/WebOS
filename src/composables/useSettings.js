import { reactive, ref, watch } from 'vue';

export const wallpapers = {
  'Сумерки': 'linear-gradient(135deg, #151c32, #444b72, #867fa5)',
  'Океан': 'radial-gradient(ellipse at 90% 110%, #4bd1c3, transparent 65%), linear-gradient(140deg, #091436, #1662ba)',
  'Закат': 'radial-gradient(ellipse at 10% 110%, #ffb478, transparent 70%), linear-gradient(130deg, #d74d78, #42216e)',
  'Лес': 'linear-gradient(145deg, #082730, #22665e 55%, #9cb880)',
  'Графит': 'linear-gradient(120deg, #101116, #414450 70%, #242632)',
};

export const themes = { light: 'Светлая', dark: 'Тёмная', system: 'Системная' };
const key = 'webos.settings.v1';
const defaults = {
  theme: 'light',
  wallpaper: 'Сумерки',
  dockSize: 48,
  clock24: true,
  seconds: false,
  showDate: true,
};

export function parseSettings(data) {
  const values = { ...defaults };
  if (!data || typeof data !== 'object') return values;
  if (Object.hasOwn(themes, data.theme)) values.theme = data.theme;
  if (Object.hasOwn(wallpapers, data.wallpaper)) values.wallpaper = data.wallpaper;
  if (Number.isInteger(data.dockSize) && data.dockSize >= 36 && data.dockSize <= 64) {
    values.dockSize = data.dockSize;
  }
  for (const field of ['clock24', 'seconds', 'showDate']) {
    if (typeof data[field] === 'boolean') values[field] = data[field];
  }
  return values;
}

export function useSettings() {
  const warning = ref('');
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    warning.value = 'Не удалось прочитать настройки. Используются исходные значения.';
  }
  const settings = reactive(parseSettings(saved));
  watch(settings, () => {
    try {
      localStorage.setItem(key, JSON.stringify(settings));
      warning.value = '';
    } catch {
      warning.value = 'Настройки действуют только до перезагрузки страницы.';
    }
  });

  function reset() {
    Object.assign(settings, defaults);
  }

  return { settings, warning, reset };
}
