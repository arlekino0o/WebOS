import { createRouter, createWebHistory } from 'vue-router';
import LockScreen from '../pages/LockScreen.vue';
import DesktopPage from '../pages/DesktopPage.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: LockScreen },
    { path: '/desktop', component: DesktopPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});
