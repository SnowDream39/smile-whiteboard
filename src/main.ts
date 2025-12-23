import { createApp } from 'vue'
import App from './App.vue'
import '@/assets/styles.css'
import 'virtual:uno.css'

createApp(App).mount('#app')

// 监听深色模式
const media = window.matchMedia('(prefers-color-scheme: dark)')

function updateTheme() {
  if (media.matches) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

updateTheme() // 初始化一次
media.addEventListener('change', updateTheme)
