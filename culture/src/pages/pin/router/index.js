import { createRouter, createWebHashHistory } from 'vue-router';

import Intro from '../views/Intro.vue';
import Story from '../views/Story.vue';
import Main from '../views/Main.vue';
import EventInfo from '../views/EventInfo.vue';
import Pin from '../views/Pin.vue';
import Test from '../views/Test.vue';
import MapPage from '../views/MapPage.vue';
import Garden from '../views/Garden.vue';
import Sky from '../views/Sky.vue';
import Select from '../views/Select.vue';
import Sub from '../views/Sub.vue';
import Bear from '../views/Bear.vue';
import anywhere from '../views/Anywhere.vue';

export const routes = [
  {
    path: '/intro/:step',
    component: Intro,
    name: 'Intro',
    meta: { title: 'peacepin.com' },
    props: (route) => ({ step: +route.params.step }),
  },
  {
    path: '/story/:step',
    component: Story,
    name: 'Story',
    meta: { title: 'peacepin.com' },
    props: (route) => ({ step: +route.params.step }),
  },
  { path: '/select', component: Select, name: 'Select', meta: { title: 'peacepin.com' } },
  { path: '/event-info', component: EventInfo, name: 'EventInfo', meta: { title: 'peacepin.com' } },
  { path: '/main', component: Main, name: 'Main', meta: { title: 'peacepin.com' } },
  { path: '/sub', component: Sub, name: 'Sub', meta: { title: 'peacepin.com' } },
  { path: '/map', component: MapPage, name: 'Map', meta: { title: 'peacepin.com' } },
  { path: '/pin', component: Pin, name: 'Pin', meta: { title: 'peacepin.com' } },
  { path: '/test', component: Test, name: 'Test', meta: { title: 'peacepin.com' } },
  { path: '/garden', component: Garden, name: 'Garden', meta: { title: 'peacepin.com' } },
  { path: '/sky', component: Sky, name: 'Sky', meta: { title: 'peacepin.com' } },
  { path: '/bear', component: Bear, name: 'Bear', meta: { title: 'peacepin.com' } },
  { path: '/anywhere', component: anywhere, name: 'Anywhere', meta: { title: 'peacepin.com' } },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.afterEach((to) => {
  const pageTitle = to.meta && to.meta.title;
  window.top.document.title = pageTitle ?? 'peacepin.com';
  window.document.title = pageTitle ?? 'peacepin.com';
});

export default router;
