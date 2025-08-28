<script setup lang="ts">
import CounterGlobalProperties from '@/components/CounterGlobalProperties.vue';
import CounterLocal from '../components/CounterLocal.vue'
import CounterProvideInject from '@/components/CounterProvideInject.vue';
import CounterPinia from '@/components/CounterPinia.vue';
</script>

<template>
    <h1>Home Page</h1>
    <router-link to="/hello-world">Ir para Hello World...</router-link>
    <h2>Local State</h2>
    <div class="counter-container">
      <!-- Cada contador tem seu próprio estado local. -->
      <CounterLocal />
      <CounterLocal />
    </div>

    <h2>Global State - Global Properties</h2>
    <div class="counter-container">
      <!-- Os contadores compartilham estado via global properties. -->
      <CounterGlobalProperties />
      <CounterGlobalProperties />
    </div>

    <h2>Global State - Provide/Inject</h2>
    <div class="counter-container">
      <!-- Os contadores compartilham estado provide/inject. -->
      <CounterProvideInject />
      <CounterProvideInject />
    </div>

    <h2>Global State - Pinia</h2>
    <div class="counter-container">
      <!-- Os contadores compartilham estado via pinia. -->
      <CounterPinia />
      <CounterPinia />
    </div>
</template>