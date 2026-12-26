import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { pages } from './pages.js'

const page = pages.find((item) => item.path === location.pathname)
// Runtime overrides can change server-rendered links.
const mount = Object.keys(window.__ZIVO_CONFIG__ || {}).length ? createApp : createSSRApp
if (page) mount(App, { page }).mount('#app')
