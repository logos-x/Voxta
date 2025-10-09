<script setup>

</script>

<template>
  <aside class="h-screen border-r bg-white p-4 sticky top-0">
    <h2 class="font-semibold mb-4">Admin Panel</h2>
    <nav class="grid gap-2">
      <ol>
        <li><RouterLink to="/admin">Dashboard</RouterLink></li>
        <li><RouterLink to="/user">User</RouterLink></li>
      </ol>


    </nav>
  </aside>
</template>

<style scoped>

</style>
