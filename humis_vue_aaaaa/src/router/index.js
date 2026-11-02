import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

import HUMIS_homepage from "@/views/HUMIS_homepage.vue";
import AboutUs from '@/views/AboutUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HUMIS_homepage,
    },
    {
      path: '/about',
      name: 'about',
      Component: AboutUs,
    },
  ],
})

export default router
