import { createApp } from 'vue'
import './style.css'
import router from './router'
import HomeView from './views/HomeView.vue'

createApp(HomeView).use(router).mount('#app')
