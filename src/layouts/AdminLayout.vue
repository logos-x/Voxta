<script setup>

import AppSidebar from "@/components/AppSidebar.vue";
</script>

<template>
  <div class="min-h-screen grid grid-cols-[260px_1fr]">
    <AppSidebar />
    <section class="bg-gray-50 p-6">
      <router-view />
    </section>
  </div>
</template>

<style scoped>

</style>
