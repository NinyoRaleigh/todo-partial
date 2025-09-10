import { createWebHistory, createRouter } from 'vue-router'

import LoginPage from './pages/LoginPage.vue'

const routes = [{
    path: '/',
    name: 'Login',
    component: LoginPage,
}]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router