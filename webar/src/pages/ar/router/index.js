import { createRouter /*, createWebHistory*/, createWebHashHistory } from "vue-router";

import Home from "@/pages/ar/views/Home";
import Mission from "@/pages/ar/views/Mission";
import Docent from "@/pages/ar/views/Docent";

export const routes = [
  { path: "/", component: Home, name: "Home" },
  { path: "/mission", component: Mission, name: "Mission" },
  { path: "/docent", component: Docent, name: "Docent" },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
