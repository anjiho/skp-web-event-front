import { createRouter, createWebHashHistory } from 'vue-router';
import EntryPage from '../view/onboarding/EntryPage.vue';

import HomeMapPage from '../view/content/HomeMapPage.vue';
import ChatPage from '../view/content/ChatPage.vue';
import MapPage from '../view/content/MapPage.vue';
import DocentPage from '../view/content/DocentPage.vue';
import QuotePage from '../view/game/QuotePage.vue';
import WishPage from '../view/game/WishPage.vue';
import BellPage from '../view/game/BellPage.vue';
import Test from '../view/Test.vue';
import PinWheelPage from '../view/game/PinWheelPage.vue';
import StonePage from '../view/game/StonePage.vue';
import KeywordPage from '../view/onboarding/KeywordPage.vue';
import MainChatPage from '../view/content/MainChatPage.vue';

export const routes = [
  { path: '/paju', component: EntryPage, name: 'Entry', meta: { title: 'paju.com' } },
  { path: '/keyword', component: KeywordPage, name: 'Keyword', meta: { title: 'paju.com' } },
  {
    path: '/content/chat/:id?',
    component: ChatPage,
    name: 'Chat',
    props: (route) => ({ id: route.params.id ? +route.params.id : 0, QR: route.query.QR || 'n' }),
    meta: { title: 'paju.com' },
  },
  {
    path: '/content/main/chat',
    component: MainChatPage,
    name: 'MainChat',
    props: (route) => ({
      completeId: route.query.completeId ? +route.query.completeId : null,
      incompleteId: route.query.incompleteId ? +route.query.incompleteId : null,
      QR: route.query.QR || 'n',
    }),
    meta: { title: 'paju.com' },
  },
  { path: '/content/map/:type?/:id?', component: MapPage, name: 'Map', meta: { title: 'paju.com' } },
  {
    path: '/content/home',
    name: 'Home',
    component: () => import('../view/content/HomePage.vue'),
  },
  { path: '/content/home/map', component: HomeMapPage, name: 'HomeMap', meta: { title: 'paju.com' } },
  {
    path: '/docent/:id',
    component: DocentPage,
    name: 'Docent',
    meta: { title: 'paju.com' },
    props: (route) => ({ id: route.params.id, QR: route.query.QR || 'n' }),
  },
  {
    path: '/game/quote/:id',
    component: QuotePage,
    name: 'Quote',
    meta: { title: 'paju.com' },
    props: (route) => ({ id: route.params.id }),
  },
  {
    path: '/game/wish/:id',
    component: WishPage,
    name: 'Wish',
    meta: { title: 'paju.com' },
    props: (route) => ({ id: route.params.id }),
  },
  {
    path: '/game/bell/:id',
    component: BellPage,
    name: 'Bell',
    meta: { title: 'paju.com' },
    props: (route) => ({ id: route.params.id }),
  },
  {
    path: '/game/pinwheel/:id',
    component: PinWheelPage,
    name: 'PinWheel',
    meta: { title: 'paju.com' },
    props: (route) => ({ id: route.params.id }),
  },
  {
    path: '/game/stone/:id',
    component: StonePage,
    name: 'Stone',
    meta: { title: 'paju.com' },
    props: (route) => ({ id: route.params.id }),
  },
  {
    path: '/test',
    component: Test,
    name: 'Test',
    meta: { title: 'paju.com' },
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
  if (to.path.startsWith('/docent/') && !to.query.QR) {
    next({ path: to.path, query: { ...to.query, QR: 'n' } });
  } else {
    next();
  }
  if (to.path.startsWith('/content/chat/') && !to.query.QR) {
    next({ path: to.path, query: { ...to.query, QR: 'n' } });
  }
});

export function getPreviousRoute() {
  return previousRoute;
}

export default router;
