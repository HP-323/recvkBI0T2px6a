import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '@/pages/Dashboard.vue';
import ReportDetail from '@/pages/ReportDetail.vue';

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/report/:id',
    name: 'ReportDetail',
    component: ReportDetail
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
