<template>
  <iframe
    ref="iframeRef"
    class="iframe"
    :src="url"
    v-if="!docentAbsoluteObject || (docentAbsoluteObject && docentLoaded)"
    v-show="url && currentFrame === 'event'"
    @load="loadComplete"
    :style="frameStyle"
  ></iframe>
  <iframe
    ref="docentIframeRef"
    class="iframe"
    :src="docentUrl"
    v-if="docentAbsoluteObject"
    v-show="docentUrl && currentFrame === 'docent'"
    :style="frameStyle"
  ></iframe>
  <!-- <button class="force_conv" @click="changeScene('')">강제 전환(event - docent)</button> -->
</template>

<script>
import { computed, onMounted, ref, toRefs, watch } from "vue";
import { useStore } from "vuex";
import { useRoute, useRouter } from "vue-router";
import querystring from "querystring";
import cryptoUtil from "@/js/cryptoUtil";

export default {
  name: "Landing",
  setup() {
    const store = useStore();
    const { getters, dispatch } = store;
    const route = useRoute();
    const { eventId, attendCode } = toRefs(route.query);
    const url2 = window.location.href;
    const arDataKey = "arData=";
    const startIndex = url2.indexOf(arDataKey) + arDataKey.length;
    const arData = url2.slice(startIndex);

    const { aes256Decode } = cryptoUtil();
    const iframeHeight = ref("100%");
    const iframeRef = ref(null);
    const docentIframeRef = ref(null);
    const currentFrame = ref("event");

    const docentAbsoluteObject = ref(null);
    const docentLoaded = ref(false);

    const baseUrl = process.env.VUE_APP_PAGE_PATH;
    const urls = ref([
      `${baseUrl}/basic.html#/basic`,
      `${baseUrl}/basic.html#/basic`,
      `${baseUrl}/basic.html#/basic`,
      `${baseUrl}/ar.html#/mission`,
      `${baseUrl}/basic.html#/drag-n-drop`,
      `${baseUrl}/mind.html#/open-browser`,
    ]);

    const eventData = ref(null);
    const photoBoxData = ref(null);
    const docentData = ref(null);

    const templateType = computed(() => eventData?.value?.eventLogicalType);

    const url = computed(() => {
      if (templateType.value) {
        const type = ["BASIC", "MISSION", "BRIDGE", "SCANNING", "DRAG_DROP", "PHOTO_BASIC"];
        let query =
          `?` +
          querystring.stringify({
            ...(eventId?.value && { eventId: eventId?.value }),
            ...(attendCode?.value && { attendCode: attendCode?.value }),
            type: "landing",
          });
        return urls.value[type.findIndex((item) => item === templateType.value)] + query;
      }
      return null;
    });

    const docentUrl = computed(() => {
      if (templateType.value) {
        let query =
          `?` +
          querystring.stringify({
            ...(eventId?.value && { eventId: eventId?.value }),
            ...(attendCode?.value && { attendCode: attendCode?.value }),
            type: "landing",
          });
        return `${baseUrl}/ar.html#/docent` + query;
      }
      return null;
    });

    // 페이지를 벗어나기 전에 localstorage제거
    window.addEventListener("unload", () => {
      window.localStorage.removeItem("event_validation");
    });

    const loadComplete = () => {
      if (url.value !== null) {
        // iframe loading complete
        // TODO ifame이 로딩되기 전에 화면 가림 처리?
      }
    };

    const isIOS = () => {
      const userAgent = window.navigator.userAgent.toLowerCase();
      return /iphone|ipad|ipod/.test(userAgent);
    };

    const frameStyle = computed(() => {
      return {
        width: "100%",
        height: iframeHeight.value,
      };
    });

    const webEventGetTraceNo = function () {
      const timezoneOffset = new Date().getTimezoneOffset() * 60000;
      const timezoneDate = new Date(Date.now() - timezoneOffset);
      return timezoneDate.toISOString().slice(0, 19).replace(/[-T:]/g, "") + (Math.random() + "").slice(2, 5);
    };

    const getIOSVersion = () => {
      const userAgent = window.navigator.userAgent.toLowerCase();
      const match = userAgent.match(/(iphone\sos)\s([\d_]+)/);
      const version = match ? match[2].replace(/_/g, ".") : -1;
      return parseInt(version);
    };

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
          docentIframeRef.value?.contentWindow.document.dispatchEvent(new Event("visibilitychange"));
        } else {
          iframeRef.value?.contentWindow.document.dispatchEvent(new Event("visibilitychange"));
        }

        currentFrame.value = flag;
      } else {
        currentFrame.value = currentFrame.value === "docent" ? "event" : "docent";
      }
    };

    watch(route, () => {
      if (eventId.value !== route.query.eventId) {
        window.location.reload();
      }
    });

    onMounted(async () => {
      if (window.addEventListener) {
        window.addEventListener("message", onMessage, false);
      } else if (window.attachEvent) {
        window.attachEvent("onmessage", onMessage, false);
      }

      const iosVersion = getIOSVersion();
      if (iosVersion < 14 && isIOS()) {
        alert("OS 업데이트후 사용이 가능합니다. IOS 14 이상으로 업데이트 해주세요.");
        await dispatch("url/redirectToMain");
        return;
      }
      let eventValidation = arData;

      const isLocal = window.location.port !== "" || window.location.href.indexOf("ngrok") > -1;

      if (isLocal) {
        // eventValidation = "eMsVwlMMRrOEIVREgkU4MvKu35tphZ/qhPToC6SXxYBWeCDgXJafFPhVzsCBRDz1Xp/NZPRXVwgjeAu/9ED7WNQJ8ayYVWQldkDaKWkbUh8=";
        // eventValidation =
        //   "eMsVwlMMRrOEIVREgkU4Mm+j2vZa3+lFPmdVoOaIIosyGtS8B+nV5Z8DztY+DF2IRIKFVQLvYk1F+jYXDrOhBkI4UMAjOhIpPEf93EcfDRS602uIY7abnryfG34pwx6ZoimE0qO9/hLHakSR3RYD6vHLtysDYrmUCzLUHy6gQnjhzw1zKLG3T0PTbL6qQ5jc";
        // eventValidation =
        //   "eMsVwlMMRrOEIVREgkU4MoFYz4e4mESDfdiDuDUqPgF9li/FBJH/BYUAn8d4JSknJWkfLJB1i9eS8bHEz3/q/pTa9qWYKMuBdS1svxSHN3e7AKp60tzE5nDXPqTgXE/p9YrZc+kPj5YLiTTemFLjvRE0pzxVQs/5TZgSJ5UALA8=";
        eventValidation =
          "eMsVwlMMRrOEIVREgkU4MoFYz4e4mESDfdiDuDUqPgFy7iw+PvoZ1jvWrbnsa7Xe5DJ+EuFDG16x/jfuWDTjWW9TPgBKTU+MxnLcpxDHTrbVnZMUpMXaGDUtj+IrMVUUuSE7W2aWVtufVtXOfzhNZkbZsGZbtg6TAW799+wGa04=";
      }

      sessionStorage.setItem("event_validation", eventValidation);

      if (!isLocal && !eventId?.value) {
        // TODO query 없음! 리턴 처리 or 창닫기 로직 백엔드와 개발해서 추가
        // console.log('파라미터 없음! 리턴 처리 or 창닫기')
        await dispatch("url/closeWindow");
        // return
      }

      if (!isLocal && !eventValidation) {
        // console.log('정상적인 접근이 아님! 리턴 처리 or 창닫기')
        await dispatch("url/redirectToMain");
      }
      if (isLocal && !eventId?.value) {
        alert("[LOCAL]: eventId가 없습니다!");
        const router = useRouter();
        await router.push({ name: "Landing", query: { eventId: "" } });
        return;
      }

      try {
        const latitude = localStorage.getItem("latitude");
        const longitude = localStorage.getItem("longitude");

        let params = {
          eventId: eventId.value,
          traceNo: webEventGetTraceNo(),
          ...(latitude && { latitude }),
          ...(longitude && { longitude }),
          ...(attendCode?.value && { attendCode: attendCode?.value }),
        };

        //로컬 테스트용
        // console.log("params", params);
        // await dispatch("jsonData/setActionObjectFrame");
        // await dispatch("jsonData/setPhotoBoxData");

        // 배포용
        await dispatch("eventData/getEventData", params);
        await dispatch("eventData/getEventPhotoBox", params);

        // store에서 데이터 파싱
        eventData.value = getters["eventData/eventData"];
        photoBoxData.value = getters["eventData/photoBoxData"];

        const eventValidationData = JSON.parse(aes256Decode(eventValidation));
        await dispatch("url/setActionType", eventValidationData.activeType);
        if (eventValidationData.phoneNumber) {
          sessionStorage.setItem("userMdn", eventValidationData.phoneNumber);
        }
        if (eventValidationData.attendCode) {
          sessionStorage.setItem("userMdn2", eventValidationData.attendCode);
        }

        let newData;
        if (eventValidationData !== "photo") {
          newData = {
            ...eventData.value,
            attendCode: eventValidationData.attendCode,
          };
        } else {
          newData = {
            ...eventData.value,
          };
        }

        // 세션스토리지에 json데이터 저장
        sessionStorage.setItem("skWebArJson", JSON.stringify(newData));
        sessionStorage.setItem("skPhotoBoxJson", JSON.stringify(photoBoxData.value));

        docentAbsoluteObject.value = eventData.value.arObjectInfo.find((x) => x.pidCoordinateType === "ABSOLUTE");
        if (docentAbsoluteObject.value) {
          currentFrame.value = "docent";
          console.log(docentData.value);
        }

        // if (docentAbsoluteObject.value) {
        //   // const geoLocation = isLocal ? { lat: 37.4027, lon: 127.1035 } : { lat: coords.latitude, lon: coords.longitude };
        //   const geoLocation = { lat: coords.latitude, lon: coords.longitude };

        //   const docentParams = {
        //     eventId: docentAbsoluteObject.value.locationExposureControlPid,
        //     ...geoLocation,
        //     radius: 150,
        //   };

        //   console.log(docentParams);

        //   await dispatch("eventData/getDocentData", docentParams);

        //   docentData.value = getters["eventData/docentData"];

        //   sessionStorage.setItem("skWebArDocentJson", JSON.stringify(docentData.value));

        //   if (docentData.value.sensingArea.length) {
        //     currentFrame.value = "docent";
        //   } else if (!docentData.value.sensingArea.length) {
        //     const docentRelativeObject = eventData.value.arObjectInfo.find((x) => x.pidCoordinateType === "RELATIVE");
        //     if (docentRelativeObject) {
        //       currentFrame.value = "event";
        //     } else {
        //       alert("해당 위치에 오브젝트가 없습니다. 이동 후 다시 접속하세요.");
        //       await dispatch("url/redirectToMain");
        //     }
        //   }

        //   docentLoaded.value = true;
        // }
      } catch (err) {
        console.log(err);
        // await dispatch("url/redirectToMain");
        // return
      }
    });

    return {
      url,
      docentUrl,
      docentAbsoluteObject,
      onMessage,
      changeScene,
      loadComplete,
      frameStyle,
      iframeRef,
      docentIframeRef,
      currentFrame,
      docentLoaded,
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
