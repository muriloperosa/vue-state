<template>
  <div class="counter">
    <h2>Contador</h2>
    <p>Contagem atual: {{ state.count }}</p>
    <p>Last Update: {{ state.lastUpdated }}</p>
    <button @click="increment">Incrementar</button>
    <button @click="decrement">Decrementar</button>
    <button @click="reset">Resetar</button>
  </div>
</template>

<script>
import { inject } from 'vue'

export default {
  name: 'CounterProvideInject',
  setup() {

    // Estado global usando provide/inject
    // ProvidedCounter foi definido no main.ts.
    // Temos um exemplo de provide também em App.vue.
    const counter = inject('providedCounter')

    return {
      state: counter.state,
      increment: counter.increment,
      decrement: counter.decrement,
      reset: counter.reset
    }
  }
}
</script>