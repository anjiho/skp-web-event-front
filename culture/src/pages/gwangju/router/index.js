import { createRouter, createWebHashHistory } from 'vue-router';

import Entry from '../views/ready/Entry.vue';
import Welcome from '../views/ready/Welcome.vue';
import Language from '../views/ready/Language.vue';

import Keyword from '../views/onboarding/Keyword.vue';

import Home from '../views/content/Home.vue';
import Chat from '../views/content/Chat.vue';
import Map from '../views/content/Map.vue';
import Setting from '../views/content/Setting.vue';
import Content from '../views/content/Content.vue';

export const routes = [
  { path: '/ready', component: Entry, name: 'Entry', meta: { title: 'gwangju.com' } },
  { path: '/language', component: Language, name: 'Language', meta: { title: 'gwangju.com' } },
  { path: '/welcome', component: Welcome, name: 'Welcome', meta: { title: 'gwangju.com' } },
  { path: '/onboarding-keyword', component: Keyword, name: 'Keyword', meta: { title: 'gwangju.com' } },
  {
    path: '/content-chat',
    component: Chat,
    name: 'Chat',
    meta: { title: 'gwangju.com' },
    props: (route) => ({ finishId: route.query.finishId || null }),
  },
  {
    path: '/content-map/:id?',
    component: Map,
    name: 'Map',
    meta: { title: 'gwangju.com' },
    props: (route) => ({ contentid: route.params.id || null }),
  },
  { path: '/content-setting', component: Setting, name: 'Setting', meta: { title: 'gwangju.com' } },
  {
    path: '/home',
    component: Home,
    name: 'Home',
    meta: { title: 'gwangju.com' },
    props: (route) => ({ finishId: route.query.finishId || null, contentId: route.query.contentId || null }),
  },
  {
    path: '/content/:id',
    component: Content,
    name: 'Content',
    meta: { title: 'gwangju.com' },
    props: (route) => ({ id: route.params.id, QR: route.query.QR || 'n' }),
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

let previousRoute = null;

router.beforeEach((to, from, next) => {
  previousRoute = from;

  // QR 쿼리 파라미터가 없으면 기본값 'n'을 추가
  if (to.path.startsWith('/content/') && !to.query.QR) {
    next({ path: to.path, query: { ...to.query, QR: 'n' } });
  } else {
    next();
  }
});

router.beforeEach((_, from, next) => {
  previousRoute = from;
  next();
});

export function getPreviousRoute() {
  return previousRoute;
}

router.afterEach((to) => {
  const pageTitle = to.meta && to.meta.title;
  window.top.document.title = pageTitle ?? 'gwangju.com';
  window.document.title = pageTitle ?? 'gwangju.com';
});

export default router;
