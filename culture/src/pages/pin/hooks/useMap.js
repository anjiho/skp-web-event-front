import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useMapStore } from '../app/store/useMapStore';
import { getDistance } from '../lib/getDistance';
import { useDistanceStore } from '../app/store/useDistanceStore';

const { naver } = window;
let map;
let userMarker;
let polyline;

const MAP_OPTION = {
  zoom: 16,
  zoomControl: false,
};

const CONTENT_LAT_LNG = {
  lat: 37.893406999999996,
  lng: 126.74277,
};
const POLY_LINE_STYLE = {
  strokeWeight: 7,
  strokeStyle: 'shortdash',
  strokeColor: '#3f5dff',
};

const userMarkerTemplate = () => {
  const mobileContentArray = `
    <div class="user-marker-container">
      <span class="user-marker " />
    </div>
      `;
  return mobileContentArray;
};

const useMap = () => {
  const { isPositionLoadingRef, userPositionRef } = storeToRefs(useMapStore());
  const { setDistance, setDirection } = useDistanceStore();
  const isUserMarker = ref(!!userMarker);

  const createMap = () => {
    map = new naver.maps.Map('map', MAP_OPTION);
  };

  const createUserMarker = ({ lat, lng }) => {
    const position = new naver.maps.LatLng(lat, lng);
    userMarker = new naver.maps.Marker({
      position: position,
      map: map,
      icon: {
        title: 'userPosition',
        size: new naver.maps.Size(38, 58),
        anchor: new naver.maps.Point(20, 20),
        content: userMarkerTemplate({ title: 'userPosition' }),
      },
    });
    userMarker.setMap(map);
  };
  const createPolyline = ({ start, end }) => {
    const polyline = new naver.maps.Polyline({
      map: map,
      path: [start, new naver.maps.LatLng(end.lat, end.lng)],
      style: POLY_LINE_STYLE,
    });
    polyline.setStyles(POLY_LINE_STYLE);
    return polyline;
  };

  const updateUserMarker = ({ lat, lng }) => {
    const position = new naver.maps.LatLng(lat, lng);
    userMarker.setPosition(position);
  };

  const updateDirection = ({ lat1, lng1, lat2, lng2 }) => {
    const lat1Rad = (lat1 * Math.PI) / 180;
    const lon1Rad = (lng1 * Math.PI) / 180;
    const lat2Rad = (lat2 * Math.PI) / 180;
    const lon2Rad = (lng2 * Math.PI) / 180;

    const deltaLon = lon2Rad - lon1Rad;

    const y = Math.sin(deltaLon) * Math.cos(lat2Rad);
    const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) - Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(deltaLon);

    let theta = Math.atan2(y, x);
    theta = (theta * 180) / Math.PI;
    theta = (theta + 360) % 360;

    let direction = '';
    if (theta >= 22.5 && theta < 67.5) {
      direction = '북동';
    } else if (theta >= 67.5 && theta < 112.5) {
      direction = '동';
    } else if (theta >= 112.5 && theta < 157.5) {
      direction = '남동';
    } else if (theta >= 157.5 && theta < 202.5) {
      direction = '남';
    } else if (theta >= 202.5 && theta < 247.5) {
      direction = '남서';
    } else if (theta >= 247.5 && theta < 292.5) {
      direction = '서';
    } else if (theta >= 292.5 && theta < 337.5) {
      direction = '북서';
    } else {
      direction = '북';
    }
    setDirection({ direction, theta });
  };

  const setMapCenterByUserMarker = () => {
    if (userMarker && map) {
      const userMarkerPosition = userMarker.getPosition();
      map.panTo(userMarkerPosition, { duration: 500 });
    } else {
      console.warn('유저의 위치를 받아오는 중입니다. 조금만 기다려주세요.');
    }
  };

  const createContentMarker = () => {
    const marker = new naver.maps.Marker({
      position: new naver.maps.LatLng(CONTENT_LAT_LNG.lat, CONTENT_LAT_LNG.lng),
      map: map,
    });

    return marker;
  };

  const watchSuccessCallback = ({ lat, lng }) => {
    userPositionRef.value = { lat: lat, lng: lng };
    isUserMarker.value = !!userMarker;

    if (userMarker) {
      updateUserMarker({
        lat: userPositionRef.value.lat,
        lng: userPositionRef.value.lng,
      });
    } else {
      createUserMarker({
        lat: userPositionRef.value.lat,
        lng: userPositionRef.value.lng,
      });
      setTimeout(() => {
        setMapCenterByUserMarker();
      }, 500);
    }
  };

  const watchErrorCallback = () => {
    if (userMarker) userMarker.setMap(null);
    userMarker = null;
  };
  const getUserPorisiton = () => {
    return new Promise((resolve, reject) => {
      const position = userMarker.getPosition();
      if (position) {
        resolve(position);
      } else {
        reject();
      }
    });
  };

  watch(userPositionRef, () => {
    if (!userPositionRef.value) {
      console.warn('유저의 위치 정보를 아직 받아오지 못했습니다.');
      polyline.setMap(null);
      polyline = null;
    } else {
      getUserPorisiton()
        .then((result) => {
          if (polyline) polyline.setMap(null);
          polyline = createPolyline({ start: result, end: CONTENT_LAT_LNG });

          const { lat: lat1, lng: lng1 } = userPositionRef.value;
          const { lat: lat2, lng: lng2 } = CONTENT_LAT_LNG;

          const distance = getDistance({
            lat1,
            lng1,
            lat2,
            lng2,
          });
          setDistance(distance);

          updateDirection({ lat1, lng1, lat2, lng2 });
        })
        .catch((error) => {
          console.error(error);
        });
    }
  });

  onMounted(async () => {
    await nextTick();
    if (!userPositionRef.value) isPositionLoadingRef.value = false;
    createMap();
    createContentMarker();
  });

  const cleanup = () => {
    map = null;
    userMarker = null;
  };

  onBeforeUnmount(cleanup);

  return {
    watchSuccessCallback,
    watchErrorCallback,
    setMapCenterByUserMarker,
  };
};

export default useMap;
