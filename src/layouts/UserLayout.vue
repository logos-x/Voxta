<script setup>

import AppHeader from "@/components/AppHeader.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="container mx-auto px-4 py-6">
      <router-view />
    </main>
  </div>
</template>

<style scoped>

</style>
