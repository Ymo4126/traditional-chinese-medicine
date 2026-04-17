import { createRouter, createWebHashHistory } from 'vue-router'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'
import Main from '../components/Main.vue'
import PhysicalHealthForm from '../components/PhysicalHealthForm.vue'

const routes = [
  { path: '/', redirect: '/Main' },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/main', component: Main },
  { path: '/health-form', component: PhysicalHealthForm },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
