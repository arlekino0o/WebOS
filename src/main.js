import { createApp } from 'vue'
import './assets/styles/global.css'
import router from './router/index.js'
import App from './App.vue'

createApp(App).use(router).mount('#app')
