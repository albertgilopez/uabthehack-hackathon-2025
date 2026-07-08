import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    // Ediciones
    {
      path: '/ediciones',
      name: 'editions',
      component: () => import('../views/editions/EditionsIndexView.vue'),
    },
    {
      path: '/ediciones/:year',
      name: 'edition-detail',
      component: () => import('../views/editions/EditionDetailView.vue'),
    },
    {
      path: '/ediciones/:year/about',
      name: 'edition-about',
      component: () => import('../views/editions/EditionAboutView.vue'),
    },
    {
      path: '/ediciones/:year/schedule',
      name: 'edition-schedule',
      component: () => import('../views/editions/EditionScheduleView.vue'),
    },
    {
      path: '/ediciones/:year/prizes',
      name: 'edition-prizes',
      component: () => import('../views/editions/EditionPrizesView.vue'),
    },
    {
      path: '/ediciones/:year/challenges',
      name: 'edition-challenges',
      component: () => import('../views/editions/EditionChallengesView.vue'),
    },
    // Galeria
    {
      path: '/galeria',
      name: 'galeria',
      component: () => import('../views/GalleryView.vue'),
    },
    // Mantener /gallery como redirect
    {
      path: '/gallery',
      redirect: '/galeria',
    },
    // Historia
    {
      path: '/history',
      name: 'history',
      component: () => import('../views/HistoryView.vue'),
    },
    // Legal
    {
      path: '/legal/aviso-legal',
      name: 'aviso-legal',
      component: () => import('../views/legal/AvisoLegalView.vue'),
    },
    {
      path: '/legal/privacidad',
      name: 'privacidad',
      component: () => import('../views/legal/PrivacidadView.vue'),
    },
    {
      path: '/legal/cookies',
      name: 'cookies',
      component: () => import('../views/legal/CookiesView.vue'),
    },
    {
      path: '/legal/terminos',
      name: 'terminos',
      component: () => import('../views/legal/TerminosView.vue'),
    },
    {
      path: '/legal/precios',
      name: 'precios',
      component: () => import('../views/legal/PreciosView.vue'),
    },
    // Redirects para rutas antiguas
    {
      path: '/register/:role',
      redirect: '/ediciones/2025',
    },
    {
      path: '/login',
      redirect: '/',
    },
    // 404
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      component: () => import('../views/404View.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

export default router
