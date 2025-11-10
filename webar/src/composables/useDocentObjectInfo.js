import { computed, ref } from "vue";
import { useStore } from "vuex";

export default function useDocentObjectInfo() {
  const { getters, dispatch } = useStore();

  const arGpsAssetInfoList = ref(null);

  const arObjectInfoList = ref(null);
  const arGpsObjectInfo = ref(null);
  const docentObjectInfoList = ref(null);
  const arGpsObjectInfoList = ref(null);

  const nearDocentObjectInfo = ref(null);

  const bridgeInfoList = ref(null);
  const bridgeInfo = ref(null);
  const docentBridgeInfoList = ref(null);

  const refreshDocentObjectInfo = async () => {
    await dispatch("eventData/getStroageDocentData");
    await dispatch("eventData/getStroageDocentObjectData");
    await dispatch("eventData/getStroageNearDocentObject");
  };

  const setDocentObjectInfoFromStore = () => {
    arObjectInfoList.value = getters[`eventData/arObjectInfoList`];
    docentObjectInfoList.value = getters["eventData/docentData"];
    bridgeInfoList.value = getters["eventData/bridgeObjectInfoList"];

    if (bridgeInfoList.value.length) {
      bridgeInfo.value = bridgeInfoList.value[0];
      docentBridgeInfoList.value = docentObjectInfoList.value?.sensingArea?.map((el) => ({
        ...bridgeInfo.value,
        itemID: el.id,
        sourceUri: el.bridgetUrl ? el.bridgetUrl : bridgeInfo.value.sourceUri,
        originalSourceUri: bridgeInfo.value.sourceUri,
      }));
    }

    arGpsObjectInfo.value = arObjectInfoList.value.find((x) => x.pidCoordinateType === "ABSOLUTE");

    arGpsObjectInfoList.value = docentObjectInfoList.value?.sensingArea?.map((el) => {
      const stayObject = {
        ...arGpsObjectInfo.value.stayObject,
        originalSourceUri: arGpsObjectInfo.value.stayObject.sourceUri,
        sourceUri: el.objectUrl ? el.objectUrl : arGpsObjectInfo.value.stayObject.sourceUri,
        originalItemID: arGpsObjectInfo.value.stayObject.itemID,
        itemID: el.id,
        midName: el.midName,
        latitude: el.latitude,
        longitude: el.longitude,
        objectUrl: el.objectUrl,
        bridgetUrl: el.bridgetUrl,
      };

      const touchObject = arGpsObjectInfo.value.touchObject
        ? {
            ...arGpsObjectInfo.value.touchObject,
            originalSourceUri: arGpsObjectInfo.value.touchObject?.sourceUri,
            itemID: el.id,
            sourceUri: el.changeUrl ? el.changeUrl : arGpsObjectInfo.value.touchObject?.sourceUri,
            changeUrl: el.changeUrl,
          }
        : {};
      return {
        ...arGpsObjectInfo.value,
        tid: docentObjectInfoList.value.tid,
        stayObject: stayObject,
        touchObject: touchObject,
      };
    });

    dispatch("eventData/setDocentData", docentObjectInfoList.value);
    dispatch("eventData/setDocentObjectData", arGpsObjectInfoList.value || {});
    arGpsAssetInfoList.value = getters[`eventData/arDocentAssetInfoList`];

    nearDocentObjectInfo.value = getters[`eventData/nearDocentObject`];
  };

  const removeGpsItem = (itemID) => {
    if (!itemID) throw new Error("itemID must be required");
    if (arGpsObjectInfoList.value) {
      arGpsObjectInfoList.value = arGpsObjectInfoList.value.filter((item) => item.stayObject.itemID !== itemID);
      docentObjectInfoList.value.sensingArea = docentObjectInfoList.value.sensingArea.filter((item) => item.id !== itemID);
      dispatch("eventData/setDocentObjectData", arGpsObjectInfoList.value);
      dispatch("eventData/setDocentData", docentObjectInfoList.value);
    }
    if (arGpsAssetInfoList.value) {
      arGpsAssetInfoList.value = arGpsAssetInfoList.value.filter((item) => item.itemID !== itemID);
    }

    // dispatch("eventData/setIsEventFinish", arGpsObjectInfoList.value.length === 0);
    dispatch("eventData/setNearDocentObject", {});
  };

  const isEventFinish = computed(() => arGpsObjectInfoList.value.length === 0);

  const nearDocentObject = computed(() => getters[`eventData/nearDocentObject`]);

  return {
    arGpsObjectInfo,
    arGpsAssetInfoList,
    arGpsObjectInfoList,
    docentBridgeInfoList,
    nearDocentObject,
    isEventFinish,
    removeGpsItem,
    setDocentObjectInfoFromStore,
    refreshDocentObjectInfo,
  };
}
