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
import { getCurrentInstance } from 'vue'

export default {
  name: 'CounterGlobalProperties',
  setup() {

    // Estado global usando globalProperties
    // $globalCounter foi definida no main.ts.
    const { appContext } = getCurrentInstance()
    const { $globalCounter } = appContext.config.globalProperties

    return {
      state: $globalCounter.stateGlobal,
      increment: $globalCounter.incrementGlobal,
      decrement: $globalCounter.decrementGlobal,
      reset: $globalCounter.resetGlobal
    }
  }
}
</script>