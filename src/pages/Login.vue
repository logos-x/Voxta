<script setup>
import { ref, nextTick } from 'vue'
import { useAuthStore } from '@/stores/auth.js'
import { useRoute, useRouter } from 'vue-router'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const emailOrUsername = ref('')
const password = ref('')

async function onSubmit() {
  try {
    auth.login({ emailOrUsername: emailOrUsername.value, password: password.value })

    await nextTick()

    if (auth.role === 'ADMIN') {
      router.replace({ name: 'admin.dashboard'})
    } else {
      router.replace(route.query.redirect || { name: 'home'})
    }
  } catch (e) {
    console.error(e)
  }
}
</script>

<template>
  <h2 class="text-xl font-semibold mb-4">Đăng nhập</h2>
  <form @submit.prevent="onSubmit" class="grid gap-3">
    <input v-model="emailOrUsername" type="text" placeholder="Username" class="input" />
    <input v-model="password" type="password" placeholder="Mật khẩu" class="input" />
    <button :disabled="auth.loading" class="btn">Đăng nhập</button>
    <p v-if="auth.error" class="text-red-600 text-sm">{{ auth.error}}</p>
    <RouterLink to="/auth/register" class="text-sm underline">Chưa có tài khoản? Đăng ký</RouterLink>
  </form>
</template>

<style scoped>
.input{border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px}
.btn{background: #111827; color: white; border-radius: 8px; padding: 10px}
</style>
