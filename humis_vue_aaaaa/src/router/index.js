import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

import HumisHompage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHompage,
    },
    {
      path: '/about',
      name: 'about',
      Component: AboutUs,
    },
  ],
})

export default router
