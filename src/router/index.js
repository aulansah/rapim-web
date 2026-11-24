import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '../stores/auth'

const routes = [
  { path: '/login', component: () => import('../views/LoginView.vue'), meta: { guest: true } },
  { path: '/register', component: () => import('../views/RegisterView.vue'), meta: { guest: true } },
  {
    path: '/',
    component: () => import('../layouts/AttendeeLayout.vue'),
    meta: { auth: true },
    children: [
      { path: '', component: () => import('../views/attendee/HomeView.vue') },
      { path: 'feedback', component: () => import('../views/attendee/FeedbackView.vue') },
      { path: 'presence', component: () => import('../views/attendee/PresenceView.vue') },
      { path: 'maps', component: () => import('../views/attendee/MapsView.vue') },
      { path: 'profile', component: () => import('../views/attendee/ProfileView.vue') },
      { path: 'news', component: () => import('../views/attendee/NewsView.vue') },
      { path: 'news/:id', component: () => import('../views/attendee/NewsDetailView.vue') },
      { path: 'rundown', component: () => import('../views/attendee/RundownView.vue') },
      { path: 'gallery', component: () => import('../views/attendee/GalleryView.vue') },
      { path: 'content', component: () => import('../views/attendee/ContentView.vue') },
      { path: 'ask', component: () => import('../views/attendee/AskBoeView.vue') },
      { path: 'selfie', component: () => import('../views/attendee/SelfieView.vue') },
      { path: 'attendance', component: () => import('../views/attendee/AttendanceView.vue') },
      { path: 'notifications', component: () => import('../views/attendee/NotificationsView.vue') },
      { path: 'settings', component: () => import('../views/attendee/SettingsView.vue') },
      { path: 'help', component: () => import('../views/attendee/HelpView.vue') },
    ],
  },
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { auth: true, admin: true },
    children: [
      { path: '', component: () => import('../views/admin/DashboardView.vue') },
      { path: 'news', component: () => import('../views/admin/AdminNewsView.vue') },
      { path: 'rundown', component: () => import('../views/admin/AdminRundownView.vue') },
      { path: 'questions', component: () => import('../views/admin/AdminQuestionsView.vue') },
      { path: 'notifications', component: () => import('../views/admin/AdminNotificationsView.vue') },
      { path: 'gallery', component: () => import('../views/admin/AdminGalleryView.vue') },
    ],
  },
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
