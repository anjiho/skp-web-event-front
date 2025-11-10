<template>
  <div id="map" style="width: 100%; height: 100%; vertical-align: middle"></div>
</template>

<script>
import { ref, toRefs, watch } from "vue";

export default {
  name: "ArGpsMap",
  props: {
    currentPosition: {
      type: Object,
    },
    arData: {
      type: Object,
    },
  },
  setup(props) {
    const { currentPosition, arData } = toRefs(props);

    const map = ref(null);
    const marker = ref(null);
    const mountedMap = ref(false);

    watch(arData, (newVal) => {
      if (mountedMap.value && newVal) {
        retrieveMap();
        map.value.panTo(new window.naver.maps.LatLng(currentPosition.value.latitude, currentPosition.value.longitude));
      }
    });

    watch(currentPosition, () => {
      if (!mountedMap.value) {
        initMap();
        retrieveMap();
      }
    });

    const initMap = () => {
      const mapCenter = new window.naver.maps.LatLng(currentPosition.value.latitude, currentPosition.value.longitude);

      const mapOptions = {
        center: mapCenter,
        zoom: 18,
        mapTypeControl: false,
        logoControl: false,
      };

      map.value = new window.naver.maps.Map("map", mapOptions);

      mountedMap.value = true;
    };

    const retrieveMap = () => {
      marker.value?.map((el) => {
        el.setMap(null);
      });

      // 오브젝트 위치
      // <div style="position:absolute; left:0; top:0; width:60px; background-color:#F2F0EA; text-align:center; border:1px solid #6C483B; opacity: 0.7; line-height: 0.7rem;">
      marker.value = arData.value
        .filter((x) => Number(x.stayObject.distance) <= 250)
        .map(
          (el) =>
            new window.naver.maps.Marker({
              position: new window.naver.maps.LatLng(el.stayObject.latitude, el.stayObject.longitude),
              map: map.value,
              icon: {
                content: `<div style="position:absolute; left:0; top:0; width:60px; background-color:black; text-align:center; opacity: 0.6; line-height: 0.7rem; border-radius: 20px;">
                            <img src="${el.stayObject.objectUrl}" style="width: 30px; height:30px; padding-left: 5px;">
                            <br />
                            <span style="font-weight: bold; font-size: 0.625rem; color: #d0c6c6;"> 
                              ${el.stayObject.midName.trim().replace(/ /gi, "<br />")} <br /> 
                              ${el.stayObject.distance}M
                            </span>
                          </div>`,
                size: new window.naver.maps.Size(56, 56),
                origin: new window.naver.maps.Point(0, 0),
                anchor: new window.naver.maps.Point(26, 26),
              },
            })
        );

      // 유저 위치
      marker.value.push(
        new window.naver.maps.Marker({
          position: new window.naver.maps.LatLng(currentPosition.value.latitude, currentPosition.value.longitude),
          map: map.value,
          icon: {
            content: `<div style="position:absolute; left:0; top:0; width:30px; height:35px; text-align:center;">
                        <img src="https://dt-static.syrup.co.kr/docent/pin/pin_location_1.png" style="width: 30px; height:35px;" class="blinking">
                      </div>`,
            size: new window.naver.maps.Size(56, 56),
            origin: new window.naver.maps.Point(0, 0),
            anchor: new window.naver.maps.Point(26, 26),
          },
        })
      );
    };

    return {
      retrieveMap,
    };
  },
};
</script>

<style scoped></style>
