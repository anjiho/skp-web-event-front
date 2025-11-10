import { createRouter /*, createWebHistory*/, createWebHashHistory } from "vue-router";

import Main from "@/pages/starbucks/views/Main";
import PhotoCard from "@/pages/starbucks/views/PhotoCard";

export const routes = [
  { path: "/main", component: Main, name: "Main", meta: { title: "starbucksar.com" } },
  { path: "/photocard", component: PhotoCard, name: "PhotoCard", meta: { title: "starbucksar.com" } },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.afterEach((to) => {
  const pageTitle = to.meta && to.meta.title;
  window.top.document.title = pageTitle ?? "starbucksar.com";
  window.document.title = pageTitle ?? "starbucksar.com";
});

export default router;
