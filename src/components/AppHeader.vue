<script setup>
import { useAuthStore } from '@/stores/auth.js'
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const auth = useAuthStore()
const router = useRouter()
const isAuthenticated = computed(() => auth.isAuthenticated)
const isAdmin = computed(() => auth.isAdmin)

function logout() {
  auth.logout()
  router.push({ name: 'login' })
}

function goAdmin() {
  router.push({ name: 'admin.dashboard' })
}
</script>

<template>
 <header class="border-b bg-white">
   <div class="container mx-auto px-4 h-14 flex items-center justify-between">
     <h1 class="font-semibold">Voxta</h1>
     <nav class="flex items-center gap-4">
       <RouterLink to="/">Trang chủ</RouterLink>
       <button @click="goAdmin" v-if="isAdmin">Quản trị</button>
       <button @click="logout" v-if="isAuthenticated">Đăng xuất</button>
       <RouterLink to="/auth/login" v-else>Đăng nhập</RouterLink>
     </nav>
   </div>
 </header>
</template>

<style scoped>

</style>
