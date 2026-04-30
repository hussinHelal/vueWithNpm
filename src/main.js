import './assets/main.css'
import 'jquery'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import Test from './components/test.vue'
import greeting from './components/greeting.vue'
import home from './components/home.vue'
import blog from './components/blog.vue'
import help from './components/help.vue'
import about from './components/about.vue'
import App from './App.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: home },
    { path: '/test', component: Test },
    { path: '/greeting', component: greeting },
    { path: '/blog', component: blog },
    { path: '/help', component: help },
    { path: '/about', component: about },
  ]
})

createApp(App).use(router).mount('#app')
