<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()
const username = ref(''), email = ref(''), password = ref('')
async function onSubmit() {
  await auth.register({ username: username.value, email: email.value, password: password.value })
  router.push({ name: 'login' })
}
</script>

<template>
  <h2 class="text-xl font-semibold mb-4">Đăng ký</h2>
  <form @submit.prevent="onSubmit" class="grid gap-3">
    <input v-model="username" placeholder="Họ tên" class="input"/>
    <input v-model="email" type="email" placeholder="Email" class="input"/>
    <input v-model="password" type="password" placeholder="Mật khẩu" class="input"/>
    <button :disabled="auth.loading" class="btn">Tạo tài khoản</button>
    <p v-if="auth.error" class="text-red-600 text-sm">{{ auth.error }}</p>
    <RouterLink to="/auth/login" class="text-sm underline">Đã có tài khoản? Đăng nhập</RouterLink>
  </form>
</template>

<style scoped>

</style>
