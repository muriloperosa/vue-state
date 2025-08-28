import { computed, reactive } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {

  // state
  const state = reactive({
      count: 0,
      lastUpdated: 'Nunca... (via Pinia)'
  })
  
  // Funções para manipular o estado
  const increment = computed(() => {
      state.count++
      state.lastUpdated = new Date().toLocaleTimeString()
  })
  
  const decrement = computed(() => {
      state.count--
      state.lastUpdated = new Date().toLocaleTimeString()
  })
  
  const reset = computed(() => {
      state.count = 0
      state.lastUpdated = new Date().toLocaleTimeString()
  })

  return { state, increment, decrement , reset }
})
