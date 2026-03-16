import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: () => import('../views/InicioView.vue') },
    { path: '/productos', component: () => import('../views/ProductosView.vue') },
    { path: '/productos/crear', component: () => import('../views/CrearProductoView.vue') },
    { path: '/productos/:id', component: () => import('../views/EditarProductoView.vue') },
    { path: '/carrito', component: () => import('../views/CarritoView.vue') },
  ],
})

export default router
