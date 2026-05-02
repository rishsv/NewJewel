import { createRouter, createWebHistory } from 'vue-router'
import Masterwork from '../views/Masterwork.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'masterwork',
      component: Masterwork
    },
    {
      path: '/bespoke',
      name: 'bespoke',
      component: () => import('../views/Bespoke.vue')
    },
    {
      path: '/archives',
      name: 'archives',
      component: () => import('../views/Archives.vue')
    },
    {
      path: '/traceability',
      name: 'traceability',
      component: () => import('../views/Traceability.vue')
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/Profile.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/Cart.vue')
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('../views/Search.vue')
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('../views/Products.vue')
    }
  ]
})

export default router
