import { createApp, reactive } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import '/assets/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// START: Estado global reativo via provide/inject
const state = reactive({
    count: 0,
    lastUpdated: 'Nunca... (via provide/inject)'
})

// Funções para manipular o estado
const increment = () => {
    state.count++
    state.lastUpdated = new Date().toLocaleTimeString()
}

const decrement = () => {
    state.count--
    state.lastUpdated = new Date().toLocaleTimeString()
}

const reset = () => {
    state.count = 0
    state.lastUpdated = new Date().toLocaleTimeString()
}

app.provide('providedCounter', {
    state,
    increment,
    decrement,
    reset
})
// END: Estado global reativo via provide/inject


// START: Estado global reativo via provide/inject
const stateGlobal = reactive({
    count: 0,
    lastUpdated: 'Nunca... (via global properties)'
})

// Funções para manipular o estado
const incrementGlobal = () => {
    stateGlobal.count++
    stateGlobal.lastUpdated = new Date().toLocaleTimeString()
}

const decrementGlobal = () => {
    stateGlobal.count--
    stateGlobal.lastUpdated = new Date().toLocaleTimeString()
}

const resetGlobal = () => {
    stateGlobal.count = 0
    stateGlobal.lastUpdated = new Date().toLocaleTimeString()
}


app.config.globalProperties.$globalCounter = {
    stateGlobal,
    incrementGlobal,
    decrementGlobal,
    resetGlobal
}
 // END: Estado global reativo via provide/inject

app.mount('#app')
