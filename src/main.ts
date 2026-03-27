import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import i18n from '@/utils/i18n'

createApp(App).use(router).use(createPinia()).use(i18n).mount('#app')
