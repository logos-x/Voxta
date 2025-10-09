import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from "@/stores/auth.js";

const pinia = createPinia()
const app = createApp(App)
app.use(pinia)

const auth = useAuthStore()
if (localStorage.getItem('token')) {
  auth.token = localStorage.getItem('token')
  const rawUser = localStorage.getItem('user')
  auth.user = rawUser ? JSON.parse(rawUser) : null
}

app.use(router)

router.isReady().then(() => {
  app.mount('#app')
})
