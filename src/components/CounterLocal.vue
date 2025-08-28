<template>
  <div class="counter">
    <h2>Contador</h2>
    <p>Contagem atual: {{ count }}</p>
    <button @click="increment">Incrementar</button>
    <button @click="decrement">Decrementar</button>
    <button @click="reset">Resetar</button>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'CounterLocal',
  setup() {
    // Estado local usando ref
    const count = ref(0)

    // Funções para manipular o estado
    const increment = () => {
      count.value++
    }

    const decrement = () => {
      count.value--
    }

    const reset = () => {
      count.value = 0
    }

    // Retorna o estado e as funções para o template
    return {
      count,
      increment,
      decrement,
      reset
    }
  }
}
</script>