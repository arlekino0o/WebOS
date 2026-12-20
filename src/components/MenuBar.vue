<template>
  <header class="menu-bar">
    <div class="menu-left">
      <span class="logo">webOS</span>
      <RouterLink v-if="$route.path === '/desktop'" to="/" replace>Заблокировать</RouterLink>
    </div>
    <div v-if="$route.path === '/desktop'" class="menu-right">
      <span v-if="date">{{ date }}</span>
      <button title="Изменить формат времени" @click="$emit('toggle-clock')">{{ time }}</button>
    </div>
  </header>
</template>

<script setup>
defineProps({ date: String, time: String });
defineEmits(['toggle-clock']);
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

button { border: none; background: transparent; color: inherit; }

a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; }

.logo {
  font-weight: 700;
}
</style>