<template>
  <container ref="containerEl">
    <div class="loading loading2" v-if="!preAllowPermission">
      <img src="../../..//assets/img/loading01_114x120.gif" alt="로딩 이미지" />
    </div>
    <!-- ios 방향 권한 선 획득을 위한 scene -->
    <a-scene
      v-if="!preAllowPermission"
      renderer="gammaInput: true; gammaOutput: false; physicallyCorrectLights: false;"
      loading-screen="enabled: false;"
      color-space="sRGB"
      vr-mode-ui="enabled: false"
      :device-orientation-permission-ui="`enabled: true;deviceMotionMessage: ${t('MESSAGE.DEVICE_MOTION')};allowButtonText: ${t(
        'BUTTON.ALLOW'
      )}; allowButtonText: ${t('BUTTON.ALLOW')}; denyButtonText: ${t('BUTTON.DENY')};`"
      debug="false"
      @deviceorientationpermissiongranted="allowOrientationPermission"
      @deviceorientationpermissionrejected="rejectOrientationPermission"
      @deviceorientationpermissionrequested="rquestOrientationPermission"
      @loaded="loadScene"
    >
      <a-camera></a-camera>
      <a-entity></a-entity>
    </a-scene>
    <event-ar-gps-object
      v-if="docentLoaded && arGpsObjectInfoList && preAllowPermission"
      :object-list="arGpsObjectInfoList"
      :asset-list="arGpsAssetInfoList"
      @load:scene="loadScene"
      @click:object="clickObject"
      @allow:orientationpermission="allowOrientationPermission"
      @reject:orientationpermission="rejectOrientationPermission"
      @request:orientationpermission="rquestOrientationPermission"
      @animationcomplete="animationComplete"
      @message:changescenemessage="changeSceneMessage"
    />
    <event-stamp v-if="stampInfoList" ref="stampEl" :stamp-info="stampInfoList" :template-type="templateType" />
    <event-bridge v-if="bridgeInfoList" ref="bridgeEl" :bridge-list="bridgeInfoList" @close:modal="closeBridge" />
    <event-complete-modal ref="completeModalEl" :result-info="eventResult" @close:modal="closeComplete" />
    <exit-modal ref="exitModalEl" />
  </container>
</template>

<script>
import { nextTick, onMounted, ref, watch } from "vue";
import { useStore } from "vuex";

import Container from "@/components/common/Container";
import EventArGpsObject from "@/components/common/EventArGpsObject";
import EventStamp from "@/components/common/EventStamp";

import EventBridge from "@/components/modal/EventBridge";
import EventCompleteModal from "@/components/modal/EventCompleteModal";

import ExitModal from "@/components/modal/ExitModal";

import useDocentObjectInfo from "@/composables/useDocentObjectInfo";
import uesStampInfo from "@/composables/uesStampInfo";
import useBridgeInfo from "@/composables/useBridgeInfo";
import useEventData from "@/composables/useEventData";
import useResultData from "@/composables/useResultData";
import useLoading from "@/composables/useLoading";
import { useI18n } from "vue-i18n";

// import {/*deviceDetect, */isIOS, osVersion} from "mobile-device-detect";

export default {
  name: "Docent",
  components: {
    EventCompleteModal,
    EventBridge,
    EventStamp,
    EventArGpsObject,
    Container,
    ExitModal,
  },
  setup() {
    const store = useStore();
    const { dispatch, getters } = store;
    const templateType = ref(null);
    const loadedVideo = ref(false);
    const isRequestOrientationPermission = ref(false);

    // ref
    const stampEl = ref(null);
    const bridgeEl = ref(null);
    const completeModalEl = ref(null);
    const containerEl = ref(null);
    const exitModalEl = ref(null);

    const docentData = ref(null);
    const docentLoaded = ref(false);

    const docentObject = ref(null);
    const preAllowPermission = ref(false);

    const { t } = useI18n();

    const { getEventData } = useEventData({ dispatch });

    const { arGpsAssetInfoList, arGpsObjectInfoList, isEventFinish, removeGpsItem, setDocentObjectInfoFromStore, refreshDocentObjectInfo } =
      useDocentObjectInfo();

    const { stampInfoList, setStampInfoListFromStore, updateStamp } = uesStampInfo({ stampEl });

    const { bridgeInfoList, setBridgeInfoListFromStore, openBridgePopup } = useBridgeInfo({ bridgeEl });

    const { eventResult, getEventResultData, setEventResult } = useResultData({ getters, dispatch });

    const { loadingState, startLoading, startCounting } = useLoading();

    // ar object click
    const clickObject = (/*{itemID}*/) => {
      // vue-event
      // 오브젝트 클릭 중지
      containerEl.value.setClick(false);
    };

    // ar object 애니메이션 완료
    const animationComplete = async ({ itemID /*, effectType*/ }) => {
      // vue-event
      // 목록에서 itemID에 해당하는 오브젝트 제거
      removeGpsItem(itemID);

      if (templateType.value === "BASIC") {
        openCompletePopup({ itemID });
      }

      if (templateType.value === "MISSION") {
        updateStamp(itemID);
        if (isEventFinish.value) openCompletePopup({ itemID });
      }

      if (templateType.value === "BRIDGE") {
        openBridgePopup(itemID);
      }
      // 오브젝트 클릭 허용
      nextTick(() => {
        containerEl.value.setClick(true);
      });
    };

    // 브릿지 닫기 팝업
    const closeBridge = async ({ itemID }) => {
      // vue-event
      /*if(isEventFinish.value)*/ openCompletePopup({ itemID });
    };

    // 이벤트 완료 팝업 닫기
    const closeComplete = () => {
      // vue-event
      if (templateType.value === "MISSION") {
        finishEvent();
        return;
      }

      if (isEventFinish.value) finishEvent();
    };

    // 완료 팝업 열기
    const openCompletePopup = async ({ itemID }) => {
      await getEventResultData({ itemID });
      // store에서 데이터 추출
      setEventResult();
      // 이벤트 완료 팝업
      completeModalEl.value.openModal();
    };

    // 모튼 이벤트 완료
    const finishEvent = () => {
      alert(`${t("MESSAGE.EVENT_COMPLETE")}`);
      dispatch("url/redirectToMain", true);
    };

    /*
     * loading
     *
     * video / a-frame 로드의 프로세스를 관리
     * video 허용 > 기기 움직임 허용 > count > 시작 순으로 진행
     *
     * */
    // 비디오(카메라) 로드 완료
    const loadVideo = () => {
      loadedVideo.value = true;
    };

    // 비디오(카메라) 허용 거부
    const rejectVideo = () => {
      alert("카메라 사용을 허용하지 않으셨습니다. \r이벤트 페이지로 돌아갑니다.");
      dispatch("url/redirectToMain");
    };

    // Ar로드 완료
    const loadScene = () => {
      // iOS 13부터는 사용자의 움직임에 대한 허용을 해주어야 한다.
      // not iOS
      // Browser doesn't support or doesn't require permission to DeviceOrientationEvent API.
      if (typeof DeviceOrientationEvent === "undefined" || !DeviceOrientationEvent.requestPermission) {
        preAllowPermission.value = true;
        startCounting();
        return;
      }

      // iOS 13이상 - requestPermission를 통해서 허용 여부 확인
      // 허용하지 않은 상태이면 promise가 reject된다.
      DeviceOrientationEvent.requestPermission().then((result) => {
        // 이미 허용
        if (result === "granted") {
          preAllowPermission.value = true;
          startCounting();
        }
      });
    };

    // iOS 13이상
    // a-scene에서 움직임 허용 확인 함수 호출
    const rquestOrientationPermission = () => {
      // a-dialog-deny-button
      isRequestOrientationPermission.value = true;
    };

    // a-scene에서 움직임 사용
    const allowOrientationPermission = () => {
      if (!isRequestOrientationPermission.value) {
        // a-frame에서 제공하는 팝업 레이아웃 거절 버튼 이벤트
        document.querySelector(".a-dialog-deny-button").addEventListener("click", rejectOrientationPermission);
      }

      if (isRequestOrientationPermission.value) {
        preAllowPermission.value = true;
        startCounting();
      }
    };

    // a-scene에서 움직임 사용 거부
    const rejectOrientationPermission = () => {
      alert("동작 및 방향 접근을 허용하지 않으셨습니다. \r이벤트 페이지로 돌아갑니다.");
      dispatch("url/redirectToMain");
    };

    function changeSceneMessage(msg) {
      if (loadingState.value !== "LOADING") {
        window.parent.postMessage(
          {
            func: "changeScene",
            message: msg,
          },
          "*"
        );
      }
    }

    watch(preAllowPermission, async (newVal) => {
      if (newVal) {
        startLoading();

        await getEventData();

        docentObject.value = getters["eventData/arObjectInfoList"].find((x) => x.pidCoordinateType === "ABSOLUTE");

        const options = {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        };

        window.navigator.geolocation.getCurrentPosition(
          async ({ coords }) => {
            const docentParams = {
              eventId: docentObject.value.locationExposureControlPid,
              lat: coords.latitude,
              lon: coords.longitude,
              radius: 150,
            };

            await dispatch("eventData/getDocentData", docentParams);
            docentData.value = getters["eventData/docentData"];
            sessionStorage.setItem("skWebArDocentJson", JSON.stringify(docentData.value));

            // 템플릿 타입
            templateType.value = getters["eventData/templateType"];

            await refreshDocentObjectInfo();
            // 3d 객체 정보목록
            setDocentObjectInfoFromStore();
            // stamp 정보
            setStampInfoListFromStore();
            // bridge 정보
            setBridgeInfoListFromStore();

            docentLoaded.value = true;

            changeSceneMessage("docent");

            loadVideo();
          },
          (err) => {
            alert("위치권한 획득에 실패하였습니다.", JSON.stringify(err));
            dispatch("url/redirectToMain");
          },
          options
        );

        document.addEventListener("visibilitychange", async () => {
          await refreshDocentObjectInfo();
          setDocentObjectInfoFromStore();
        });
      }
    });

    onMounted(async () => {
      console.log("ar docent");
      window.top.history.pushState(null, null, window.top.location.href);
      window.top.window.addEventListener("popstate", function (event) {
        event.preventDefault();

        window.top.history.pushState(null, null, window.top.location.href);

        exitModalEl.value.exitModalVisible = true;
      });
    });

    return {
      arGpsObjectInfoList,
      arGpsAssetInfoList,
      stampInfoList,
      bridgeInfoList,
      eventResult,
      templateType,
      loadedVideo,
      loadingState,

      stampEl,
      bridgeEl,
      completeModalEl,
      containerEl,
      exitModalEl,
      docentLoaded,
      preAllowPermission,

      clickObject,
      animationComplete,
      closeBridge,
      closeComplete,
      startLoading,
      loadVideo,
      rejectVideo,
      loadScene,
      rquestOrientationPermission,
      allowOrientationPermission,
      rejectOrientationPermission,
      changeSceneMessage,
      t,
    };
  },
};
</script>

<style scoped>
.loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%; /*background:#000;opacity:0.6;*/
  background: #666;
  z-index: 6;
}
.loading img {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4.5rem;
  -webkit-transform: translate(-50%, -50%);
  z-index: 8;
}
.loading2 img {
  width: 3.5625rem;
}
.loading3 img {
  width: 5.5625rem;
}
</style>
