import { createRouter /*, createWebHistory*/, createWebHashHistory } from 'vue-router';

import Gwangju from '@/veiws/Gwangju.vue';
import Paju from '@/veiws/Paju.vue';
import Home from '@/veiws/Home.vue';
import Pin from '@/veiws/Pin.vue';

export const routes = [
  { path: '/home', component: Home, name: 'Home' },
  { path: '/ready', component: Gwangju, name: 'Gwangju' },
  { path: '/paju', component: Paju, name: 'Paju' },
  { path: '/pin', component: Pin, name: 'Pin' },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
