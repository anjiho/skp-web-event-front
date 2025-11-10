<template>
  <iframe :src="`${baseUrl}/mind.html#/photo-box`" frameBorder="0"></iframe>
</template>

<script>
import { onMounted, toRefs, ref } from "vue";
import { useStore } from "vuex";
import { useRoute } from "vue-router";
import usePvLog from "@/composables/usePvLog";

export default {
  name: "PhotoBox",
  setup() {
    const { getPvLogParams, putPvLog } = usePvLog();
    const route = useRoute();
    const { eventId } = toRefs(route.query);
    const store = useStore();
    const { dispatch, getters } = store;

    const photoBoxData = ref(null);
    const eventData = ref(null);

    onMounted(async () => {
      setTimeout(() => {
        putPvLog(getPvLogParams(0, "/main/photobox"));
      }, 1000);
      const isLocal = window.location.port !== "";

      if (!isLocal && !eventId?.value) {
        await dispatch("url/closeWindow");
        // return
      }

      try {
        let params = {
          eventId: eventId.value,
        };

        // console.log("params", params);
        // await dispatch("jsonData/setActionObjectFrame");
        // await dispatch("jsonData/setPhotoBoxData");

        // 배포용
        await dispatch("eventData/getEventData", params);
        await dispatch("eventData/getEventPhotoBox", params);

        eventData.value = getters["eventData/eventData"];
        photoBoxData.value = getters["eventData/photoBoxData"];
        sessionStorage.setItem("skWebArJson", JSON.stringify(eventData.value));
        sessionStorage.setItem("skPhotoBoxJson", JSON.stringify(photoBoxData.value));
      } catch (error) {
        await dispatch("url/redirectToMain");
        return;
      }
    });

    return {
      baseUrl: process.env.VUE_APP_PAGE_PATH,
    };
  },
};
</script>

<style scoped></style>