<template>
  <RouterView />
</template>

<script setup lang="ts">
  // Exemplo de uso de provide/inject para estado global a nível de componente pai.
  import { provide } from 'vue'
  provide('key', 'value')
</script>

