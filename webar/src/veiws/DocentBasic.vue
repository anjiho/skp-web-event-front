<template>
  <!-- <iframe ref="eventFrame" v-if="currentFrame === 'event'" :src="`${baseUrl}/basic.html#/basic`" frameBorder="0"></iframe> -->
  <iframe ref="eventFrame" v-if="docentLoaded" v-show="currentFrame === 'event'" :src="`${baseUrl}/basic.html#/basic`" frameBorder="0" class="iframe"></iframe>
  <iframe ref="docentFrame" v-show="currentFrame === 'docent'" :src="`${baseUrl}/ar.html#/docent`" frameborder="0" class="iframe"></iframe>
  <!-- <button class="force_conv" @click="changeScene('')">강제 전환(event - docent)</button> -->
</template>

<script>
import { ref, onMounted } from "vue";

export default {
  name: "DocentBasic",
  setup() {
    const currentFrame = ref("event");
    const eventFrame = ref(null);
    const docentFrame = ref(null);
    const docentLoaded = ref(false);

    const onMessage = (e) => {
      var data = e.data;
      if (data.func === "changeScene") {
        changeScene(data.message);
      }
    };

    const changeScene = (flag) => {
      docentLoaded.value = true;

      if (flag) {
        if (flag === "docent") {
          docentFrame.value.contentWindow.document.dispatchEvent(new Event("visibilitychange"));
        } else {
          eventFrame.value.contentWindow.document.dispatchEvent(new Event("visibilitychange"));
        }

        currentFrame.value = flag;
      } else {
        currentFrame.value = currentFrame.value === "docent" ? "event" : "docent";
      }
    };

    onMounted(() => {
      if (window.addEventListener) {
        window.addEventListener("message", onMessage, false);
      } else if (window.attachEvent) {
        window.attachEvent("onmessage", onMessage, false);
      }
    });

    return {
      currentFrame,
      onMessage,
      changeScene,
      eventFrame,
      docentFrame,
      docentLoaded,
      baseUrl: process.env.VUE_APP_PAGE_PATH,
    };
  },
};
</script>

<style scoped>
.force_conv {
  position: absolute;
  top: 5px;
  right: 5px;
  background-color: aliceblue;
  border-radius: 20px;
  width: 160px;
  height: 30px;
}
</style>
