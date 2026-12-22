import { createRouter, createWebHistory } from 'vue-router'
import WelcomeView from '../views/WelcomeView.vue'
import MainView from '../views/MainView.vue'

const routes = [
  { path: '/', name: 'Welcome', component: WelcomeView, alias: '/welcome' },
  { path: '/main', name: 'Main', component: MainView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path === from.path && to.hash === from.hash) return false
    if (to.hash) {
      if (to.path !== from.path) return false
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      return { el: to.hash, top: 72, behavior }
    }
    return { top: 0 }
  }
})

export default router