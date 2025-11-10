import { createApp } from "vue";

import router from "./router";
import App from "./App.vue";
import VueGtag from "vue-gtag";

const app = createApp(App);

// ga od: G-YYTHYN0X9T
app.use(VueGtag, {
  config: { id: "GTM-KLSJQ6XS" },
});

app.use(router).mount("#app");
