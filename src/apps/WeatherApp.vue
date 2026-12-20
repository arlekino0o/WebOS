<script setup>
import { onMounted, ref } from 'vue';
import { getWeather } from './weather.js';

const cityKey = 'webos.weather.city';
const city = ref('Москва');
const weather = ref(null);
const loading = ref(false);
const error = ref('');

async function loadWeather() {
  if (!city.value || loading.value) return;

  loading.value = true;
  error.value = '';

  try {
    weather.value = await getWeather(city.value);
    if (weather.value) {
      saveCity();
    } else {
      error.value = 'Город не найден. Проверьте название.';
    }
  } catch {
    error.value = 'Не удалось загрузить погоду. Повторите поиск позже.';
  } finally {
    loading.value = false;
  }
}

function saveCity() {
  try {
    localStorage.setItem(cityKey, city.value);
  } catch {
    console.warn('Не удалось сохранить город');
  }
}

onMounted(() => {
  try {
    city.value = localStorage.getItem(cityKey) || city.value;
  } catch {
    console.warn('Не удалось прочитать город');
  }
  loadWeather();
});

function dayLabel(date) {
  return new Date(date + 'T12:00').toLocaleDateString('ru-RU', {
    weekday: 'short', day: 'numeric', month: 'short',
  });
}
</script>

<template>
  <div class="weather">
    <form @submit.prevent="loadWeather">
      <input v-model.trim="city" type="search" aria-label="Город"
             placeholder="Введите город" :disabled="loading" />
      <button :disabled="loading || !city">Найти</button>
    </form>

    <p v-if="loading" role="status">Загружаем погоду…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <template v-else-if="weather">
      <section>
        <div>
          <h2>{{ weather.city }} <small>{{ weather.country }}</small></h2>
          <div>{{ weather.description }}</div>
        </div>
        <strong>{{ weather.temperature }} °C</strong>
        <div class="details">
          Влажность {{ weather.humidity }} % · Ветер {{ weather.wind }} м/с
        </div>
      </section>

      <div v-for="(day, i) in weather.days" :key="day.date" class="day">
        <span>{{ i === 0 ? 'Сегодня' : dayLabel(day.date) }}</span>
        <span>{{ day.description }}</span>
        <span><small>{{ day.min }}°</small> {{ day.max }}°</span>
      </div>
    </template>

    <footer>Данные <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></footer>
  </div>
</template>

<style scoped>
.weather {
  max-width: 580px;
  margin: auto;
  font-size: 14px;
}
form { display: flex; gap: 8px; margin-bottom: 12px; }
input, button { padding: 8px 14px; border-radius: 9px; }
input { flex: 1; background: var(--surface); color: inherit; border: 1px solid var(--divider); }
button { border: none; background: #2265c6; color: white; }
button:hover { background: #184fa2; }
button:disabled { opacity: .6; cursor: default; }
section {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  background: linear-gradient(120deg, #194789, #306ba3);
  color: white;
  padding: 14px 18px;
  border-radius: 14px;
  margin-bottom: 8px;
}
h2 { font-size: 20px; margin-bottom: 4px; overflow-wrap: anywhere; }
small { font-size: 13px; font-weight: normal; opacity: .8; }
strong { font-size: 36px; font-weight: 500; }
.details { grid-column: 1 / -1; margin-top: 10px; font-size: 13px; }
.day {
  display: grid;
  grid-template-columns: 27% 1fr auto;
  padding: 6px 5px;
  font-variant-numeric: tabular-nums;
}
.day + .day { border-top: 1px solid var(--divider); }
.day small { margin-right: 10px; }
footer { margin-top: 8px; font-size: 12px; color: var(--muted); text-align: right; }
a { color: inherit; }
p { padding: 45px 0; text-align: center; }
[role="alert"] { color: var(--danger); }
</style>
