<template>
  <div class="counter">
    <h2>Contador</h2>
    <p>Contagem atual: {{ counter.state.count }}</p>
    <p>Last Update: {{ counter.state.lastUpdated }}</p>
    <button @click="counter.increment">Incrementar</button>
    <button @click="counter.decrement">Decrementar</button>
    <button @click="counter.reset">Resetar</button>
  </div>
</template>

<script>
import { useCounterStore } from '@/stores/counter'

export default {
  name: 'CounterPinia',
  setup() {

    // Estado global usando Pinia
    // O store foi definido em src/stores/counter.ts
    const counter = useCounterStore();

    return {
      counter
    }
  }
}
</script>