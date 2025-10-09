<script setup>

</script>

<template>
  <main class="min-h-screen grid place-items-center bg-gray-50">
    <section class="w-full max-w-md bg-white shadow rounded-xl p-6">
      <slot />
      <router-view />
    </section>
  </main>
</template>

<style scoped>

</style>
