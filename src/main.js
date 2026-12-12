import { createApp } from 'vue'
import { inject } from '@vercel/analytics'
import { Icon } from '@iconify/vue'

import App from './App.vue'

const app = createApp(App)

// Init Iconify component
app.component('Icon', Icon)

// App Mounting
app.mount('#app')

// Vercel's visitor stats: no cookies, and counted only on the live site.
if (import.meta.env.PROD) inject()
