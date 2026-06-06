import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import VehiclesView from '../views/VehiclesView.vue';
import IncidentsView from '../views/IncidentsView.vue';
import TrafficView from '../views/TrafficView.vue';
import { useAuthStore } from '../stores/auth.store';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'Login', component: LoginView },
    {
      path: '/',
      name: 'Dashboard',
      component: DashboardView,
      meta: { requiresAuth: true },
    },
    {
      path: '/vehicles',
      name: 'Vehicles',
      component: VehiclesView,
      meta: { requiresAuth: true },
    },
    {
      path: '/incidents',
      name: 'Incidents',
      component: IncidentsView,
      meta: { requiresAuth: true },
    },
    {
      path: '/traffic',
      name: 'Traffic',
      component: TrafficView,
      meta: { requiresAuth: true },
    },
  ],
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.token) {
    return { name: 'Login' };
  }
});

export default router;
