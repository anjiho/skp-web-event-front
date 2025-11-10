import { createApp } from "vue";

import router from "./router";
import store from "./store";


import * as THREE from "three";

import VueFinalModal from "vue-final-modal";
import VueLoading from "vue-loading-overlay";
import "vue-loading-overlay/dist/vue-loading.css";
import i18n from "@/locales/i18n";
import App from "./App.vue";


const threePlugin = {
    install(app) {
      app.config.globalProperties.$THREE = THREE;
    }
  };

const app = createApp(App);

app.use(router).use(store).use(threePlugin).use(VueLoading).use(VueFinalModal()).use(i18n).mount("#app");
