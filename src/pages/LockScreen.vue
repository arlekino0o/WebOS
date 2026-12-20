<script setup>
import { computed, inject } from 'vue';

const { now, time } = inject('clock');
const date = computed(() => now.value.toLocaleDateString('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}));
</script>

<template>
  <main class="lock-screen">
    <div>
      <p class="date">{{ date }}</p>
      <time>{{ time }}</time>
    </div>

    <div class="profile">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="23" r="11" />
        <path d="M12 53a20 16 0 0 1 40 0Z" />
      </svg>
      <h1>Пользователь</h1>
      <RouterLink to="/desktop" replace>Разблокировать →</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.lock-screen {
  position: absolute;
  inset: 32px 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  overflow: auto;
  text-align: center;
  background: linear-gradient(#0001, #0003);
  text-shadow: 0 2px 12px #0003;
}
.date { font-size: 20px; font-weight: 500; }
.date::first-letter { text-transform: uppercase; }
time {
  font-size: clamp(42px, 12vmin, 110px);
  font-weight: 600;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
svg {
  width: 76px;
  fill: white;
  border-radius: 50%;
  border: 1px solid #fff6;
  background: #ffffff30;
}
h1 { margin: 10px 0 20px; font-size: 18px; }
a {
  display: inline-block;
  padding: 11px 22px;
  border-radius: 24px;
  background: #ffffff24;
  border: 1px solid #ffffff50;
  color: inherit;
  text-decoration: none;
  font-size: 15px;
}
a:hover { background: #ffffff40; }
</style>
