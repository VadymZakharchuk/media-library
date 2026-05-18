import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { mediaListResolver } from '@/router/resolvers/mediaList.resolver.ts';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    beforeEnter: mediaListResolver,
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/RegisterView.vue'),
  },
  {
    path: '/media/:id',
    name: 'media-detail',
    component: () => import('../views/MediaDetailsView.vue'),
    props: true,
  },
  {
    path: '/user/:id',
    name: 'user-profile',
    component: () => import('../views/UserProfileView.vue'),
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
