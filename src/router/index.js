import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '../stores/auth'

const routes = [
  { path: '/login', component: () => import('../views/LoginView.vue'), meta: { guest: true } },
  { path: '/register', component: () => import('../views/RegisterView.vue'), meta: { guest: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })

// Route guards: the UI hides admin pages, but the API enforces roles anyway.
router.beforeEach((to) => {
  const auth = useAuth()
  if (to.meta.auth && !auth.isLoggedIn) return { path: '/login', query: { next: to.fullPath } }
  if (to.meta.guest && auth.isLoggedIn) return auth.isAdmin ? '/admin' : '/'
  if (to.meta.admin && !auth.isAdmin) return '/'
})

export default router
