<template>
  <!-- <button class="force_conv" @click="forceChange(false)">첫번째 오브젝트로 강제 진입</button>
  <button class="force_conv2" @click="forceChange(true)">임의의 오브젝트로 강제 진입</button>
  <button class="force_conv3" @click="forceGps()">GPS 강제 갱신</button> -->
  <ar-gps-map v-if="isIOS()" :current-position="currentPosition" :ar-data="computedObjectList" />
  <a-scene
    embedded
    loading-screen="enabled: false;"
    id="locationscene"
    renderer="gammaInput: true; gammaOutput: false; physicallyCorrectLights: false;"
    color-space="sRGB"
    vr-mode-ui="enabled: false"
    arjs="sourceType: webcam; videoTexture: true; debugUIEnabled: false"
    :device-orientation-permission-ui="`enabled: true;deviceMotionMessage: ${t('MESSAGE.DEVICE_MOTION')};allowButtonText: ${t(
      'BUTTON.ALLOW'
    )}; allowButtonText: ${t('BUTTON.ALLOW')}; denyButtonText: ${t('BUTTON.DENY')};`"
    debug="false"
    @deviceorientationpermissiongranted="permissionGranted"
    @deviceorientationpermissionrejected="permissionRejected"
    @deviceorientationpermissionrequested="permissionRequested"
    @loaded="loaded"
  >
    <a-camera
      gps-new-camera="gpsMinDistance: 2;"
      look-controls-enabled="false"
      id="gpscamera"
      arjs-device-orientation-controls="smoothingFactor: 0.1"
      rotation-reader
    >
    </a-camera>

    <!-- device-orientation-permission-ui enbled를 false로 하면 ios 12이상에서 motion seneor를 사용 할 수 없다. -->
    <a-assets>
      <ar-asset v-for="item in assetList" :key="`asset_${item.itemID}`" :asset-data="item" @ended:video="videocomplete" />
    </a-assets>

    <a-entity position="0 0 -2" v-if="computedObjectList">
      <ar-gps-object
        v-for="item in computedObjectList"
        :key="`argpsobject_${item.itemID}`"
        :ar-data="item"
        @animationcomplete:object="animationcomplete"
        @click:object="clickObject"
        @timeout:object="timeout"
      />
    </a-entity>

    <a-entity id="centerpoint" visible="false"></a-entity>
  </a-scene>
</template>

<script>
import { ref, toRefs, onMounted, watch } from "vue";
import { useStore } from "vuex";
import ArGpsObject from "@/components/common/ArGpsObject";
import ArAsset from "@/components/common/ArAsset";
import ArGpsMap from "@/components/common/ArGpsMap";
import { useI18n } from "vue-i18n";

export default {
  name: "EventArGpsObject",
  props: ["objectList", "assetList"],
  emits: [
    "click:object",
    "load:scene",
    "request:orientationpermission",
    "allow:orientationpermission",
    "reject:orientationpermission",
    "animationcomplete",
    "message:changescenemessage",
  ],
  components: { ArAsset, ArGpsObject, ArGpsMap },
  setup(props, { emit }) {
    const { getters, dispatch } = useStore();

    const { objectList } = toRefs(props);
    const computedObjectList = ref(null);
    const docentData = ref(null);
    const centerPoint = ref(null);
    const centerPointPosition = ref(null);
    const distanceDiff = ref(0);
    const gpsUpdateCount = ref(0);
    const currentPosition = ref(null);
    const { t } = useI18n();

    // 아이템 클릭
    const clickObject = (date) => {
      emit("click:object", date);
    };

    // 애니메이션 재생 완료
    const animationcomplete = (data) => {
      emit("animationcomplete", data);
      // emit('remove', itemID);
    };
    // 설정된 시간 초과
    const timeout = (data) => {
      emit("animationcomplete", data);
    };
    // 비디오 재생 완료
    const videocomplete = (itemID) => {
      removeItem(itemID);
    };
    // 아이템 제거
    const removeItem = (itemID) => {
      emit("remove", itemID);
    };

    const loaded = () => {
      emit("load:scene");
    };

    const permissionGranted = () => {
      emit("allow:orientationpermission");
    };

    const permissionRejected = () => {
      emit("reject:orientationpermission");
    };

    const permissionRequested = () => {
      emit("request:orientationpermission");
    };

    function changeSceneMessage(msg) {
      emit("message:changescenemessage", msg);
    }

    const isIOS = () => {
      const userAgent = window.navigator.userAgent.toLowerCase();
      return /iphone|ipad|ipod/.test(userAgent);
    };

    const forceGps = () => {
      const gpsCamera = document.querySelector("[gps-new-camera]");
      gpsCamera.dispatchEvent(new Event("gps-camera-update-position", { detail: { position: {} } }));
      setTimeout(() => {
        gpsCamera.dispatchEvent(new Event("gps-camera-update-position"));
      }, 3000);
    };

    const forceChange = (random) => {
      if (computedObjectList.value.length) {
        const idx = random ? Math.floor(Math.random() * computedObjectList.value.length) : 0;
        const nearObject = {
          ...computedObjectList.value[idx],
          stayObject: { ...computedObjectList.value[idx].stayObject, stayEffectType: "HEARTBEAT", positionX: 0, positionY: 0 },
          caughtTime: new Date(),
        };
        dispatch("eventData/setNearDocentObject", nearObject);
        changeSceneMessage("event");
      } else {
        alert("진입 가능한 오브젝트가 존재하지 않습니다.");
      }
    };

    const retrieveObject = () => {
      docentData.value = getters["eventData/docentData"];
      computedObjectList.value = objectList.value.map((el) => ({ ...el, stayObject: { ...el.stayObject, distance: "..." } }));

      centerPoint.value = document.querySelector("#centerpoint");
      centerPoint.value.setAttribute("gps-new-entity-place", {
        latitude: docentData.value.lat,
        longitude: docentData.value.lon,
      });
      centerPointPosition.value = centerPoint.value.object3D.position;
    };

    watch(objectList, (newVal, prevVal) => {
      if (!newVal.length) {
        computedObjectList.value = [];
      }

      if (newVal.length && prevVal.length) {
        if (prevVal[0].tid === newVal[0].tid && newVal.length !== computedObjectList.value.length) {
          const maintains = newVal.map((x) => x.stayObject.itemID);
          computedObjectList.value = computedObjectList.value.filter((el) => maintains.includes(el.stayObject.itemID));
        }

        if (prevVal[0].tid !== newVal[0].tid) {
          retrieveObject();
        }
      }
    });

    watch(distanceDiff, async (newVal) => {
      if (newVal >= docentData.value.mradius) {
        navigator.geolocation.getCurrentPosition(async ({ coords }) => {
          const docentParams = {
            eventId: docentData.value.eventId,
            lat: coords.latitude,
            lon: coords.longitude,
            radius: 150,
          };

          await dispatch("eventData/getDocentData", docentParams);
          docentData.value = getters["eventData/docentData"];
          sessionStorage.setItem("skWebArDocentJson", JSON.stringify(docentData.value));
          document.dispatchEvent(new Event("visibilitychange"));
        });
      }
    });

    onMounted(() => {
      dispatch("eventData/setNearDocentObject", {});
      retrieveObject();

      const gpsCamera = document.querySelector("[gps-new-camera]");
      gpsCamera.addEventListener("gps-camera-update-position", (e) => {
        currentPosition.value = e.detail.position;
        let currentScene = "docent";
        let nearRangeObject = {};
        let exist = false;
        const cameraPosition = gpsCamera.object3D.position;
        computedObjectList.value = computedObjectList.value.map((el) => {
          const target = document.getElementById(`stayobjectentity_${el.stayObject.itemID}`);
          const targetPosition = target.object3D.position;

          const distance = Math.ceil(cameraPosition.distanceTo(targetPosition));
          const computedObject = { ...el, stayObject: { ...el.stayObject, distance: distance } };

          if (distance <= 250) {
            exist = true;
          }

          if (distance < docentData.value.mradius * 0.02) {
            nearRangeObject = {
              ...computedObject,
              stayObject: { ...computedObject.stayObject, stayEffectType: "HEARTBEAT", positionX: 0, positionY: 0 },
              caughtTime: new Date(),
            };
            currentScene = "event";
          }

          return computedObject;
        });

        if ((currentScene === "event" && gpsUpdateCount.value > 1) || currentScene === "docent") {
          const oldNearDocentObject = getters["eventData/nearDocentObject"];
          const caught = new Date(oldNearDocentObject.caughtTime);
          const now = new Date();
          const passed = (now.getTime() - caught.getTime()) / 1000;

          if (currentScene === "event" && nearRangeObject.stayObject && oldNearDocentObject.stayObject) {
            console.log("in progress...");
          } else if (currentScene === "docent" && !nearRangeObject.stayObject && oldNearDocentObject.stayObject && passed < 15) {
            console.log("maintain...", passed);
          } else {
            const modalContents = window.parent.document.querySelectorAll("iframe")[0].contentWindow.document.querySelectorAll(".vfm");
            const eventLoading = window.parent.document.querySelectorAll("iframe")[0].contentWindow.document.querySelector(".loading");
            let convertible = true;

            modalContents.forEach((el) => {
              if (el.style.display !== "none") {
                convertible = false;
              }
            });

            if (convertible && !eventLoading) {
              dispatch("eventData/setNearDocentObject", nearRangeObject);
              changeSceneMessage(currentScene);
            }
          }
        }

        if (gpsUpdateCount.value === 0) {
          if (!computedObjectList.value.length) {
            alert("해당 위치에 오브젝트가 없습니다. 이동 후 다시 접속하세요.");
            dispatch("url/redirectToMain");
            return;
          }

          if (!exist) {
            alert("가까운 거리내에 오브젝트가 없습니다. 오브젝트를 찾아 이동하세요.");
          }

          setTimeout(() => {
            changeSceneMessage("docent");
          }, 1000);
        }

        // distanceDiff.value = Math.ceil(cameraPosition.distanceTo(centerPointPosition.value));

        gpsUpdateCount.value += 1;
      });
    });

    return {
      clickObject,
      animationcomplete,
      videocomplete,
      timeout,
      loaded,
      permissionGranted,
      permissionRejected,
      permissionRequested,
      changeSceneMessage,
      computedObjectList,
      currentPosition,
      forceChange,
      forceGps,
      retrieveObject,
      isIOS,
      t,
    };
  },
};
</script>

<style scoped>
.force_conv {
  position: absolute;
  top: 5px;
  left: 5px;
  background-color: aliceblue;
  border-radius: 20px;
  width: 160px;
  height: 30px;
  z-index: 1000;
}
.force_conv2 {
  position: absolute;
  top: 50px;
  left: 5px;
  background-color: aliceblue;
  border-radius: 20px;
  width: 160px;
  height: 30px;
  z-index: 1000;
}

.force_conv3 {
  position: absolute;
  top: 95px;
  left: 5px;
  background-color: aliceblue;
  border-radius: 20px;
  width: 160px;
  height: 30px;
  z-index: 1000;
}
</style>
