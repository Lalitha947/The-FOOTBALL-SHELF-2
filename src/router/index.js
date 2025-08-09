import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/views/LandingPageView.vue'
import MensProduct from '../components/MensProduct.vue'
import WomensProduct from '../components/WomensProduct.vue'
import KidsProduct from '../components/KidsProduct.vue'
const routes = [
  {
    path: '/',
    name: 'Landing',
    component: LandingPage
  },
  {
    path: '/mens',
    name: 'Mens',
    component: MensProduct
  },
  {
    path: '/womens',
    name: 'Womens',
    component: WomensProduct
  },
  {
    path: '/kids',
    name: 'Kids',
    component: KidsProduct
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
