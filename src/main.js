import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { startAnalytics } from './analytics'
import './assets/css/main.css'
import './assets/css/motif.css'

startAnalytics(router)
createApp(App).use(router).mount('#app')
