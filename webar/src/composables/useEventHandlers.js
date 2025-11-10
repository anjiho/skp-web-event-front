import { ref } from "vue";
import { useStore } from "vuex";
import useLoading from "@/composables/useLoading";
import { useI18n } from "vue-i18n";

export default function useEventHandlers() {
  const { dispatch } = useStore();
  const isRequestOrientationPermission = ref(false);

  const { startCounting } = useLoading();

  const { t } = useI18n();

  // drag start event handler
  const dragStart = (data) => {
    console.log("nft dragStart : ", data);
  };

  // drag end event handler
  const dragEnd = ({ type, itemID, position }) => {
    console.log("nft dragEnd : type=%s,itemId=%s,pos=%s", type, itemID, position);
  };

  // video access rejection
  const rejectVideo = () => {
    alert(`${t("MESSAGE.CAMERA_DENIED")} \r${t("MESSAGE.TO_MAIN")}`)
    dispatch("url/redirectToMain");
  };

  // AR load complete
  const loadScene = () => {
    if (typeof DeviceOrientationEvent === "undefined" || !DeviceOrientationEvent.requestPermission) {
      startCounting();
      return;
    }

    DeviceOrientationEvent.requestPermission().then((result) => {
      if (result === "granted") {
        startCounting();
      }
    });
  };

  // requesting orientation permission
  const rquestOrientationPermission = () => {
    isRequestOrientationPermission.value = true;
  };

  // allow orientation
  const allowOrientationPermission = () => {
    if (!isRequestOrientationPermission.value) {
      document.querySelector(".a-dialog-deny-button").addEventListener("click", rejectOrientationPermission);
    }

    if (isRequestOrientationPermission.value) {
      startCounting();
    }
  };

  // reject orientation
  const rejectOrientationPermission = () => {
     alert(`${t("MESSAGE.DEVICE_MOTION_DENIED")} \r${t("MESSAGE.TO_MAIN")}`)
    dispatch("url/redirectToMain");
  };

  return {
    dragStart,
    dragEnd,
    rejectVideo,
    loadScene,
    rquestOrientationPermission,
    allowOrientationPermission,
    rejectOrientationPermission,
  };
}
