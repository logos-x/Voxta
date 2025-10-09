import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'

const AuthLayout = () => import('@/layouts/AuthLayout.vue')
const UserLayout = () => import('@/layouts/UserLayout.vue')
const AdminLayout = () => import('@/layouts/AdminLayout.vue')

const Login = () => import('@/pages/Login.vue')
const Register = () => import('@/pages/Register.vue')
const Home = () => import('@/pages/Home.vue')
const AdminDashboard = () => import('@/pages/admin/Dashboard.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          path: 'login',
          name: 'login',
          component: Login,
          meta: { guestOnly: true}
        },
        {
          path: 'register',
          name: 'register',
          component: Register,
          meta: { guestOnly: true}
        }
      ]
    },
    {
      path: '/',
      component: UserLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: Home,
          meta: { title: 'Trang chủ' },
        }
      ]
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true, roles: ['ADMIN'] },
      children: [
        {
          path: '',
          name: 'admin.dashboard',
          component: AdminDashboard,
          meta: { title: 'Quản trị' },
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    }
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  const isAuth = auth.isAuthenticated
  const role = auth.role


  if (to.meta.guestOnly && isAuth) {
    return role === 'ADMIN' ? { name: 'admin.dashboard' } : { name: 'home' }
  }

  if (to.meta.requiresAuth && !isAuth) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.roles && !to.meta.roles.includes(role)) {
    return role === 'ADMIN' ? { name: 'admin.dashboard' } : { name: 'home' }
  }

  return true
})

export default router
