import { nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue';
import { storeToRefs } from 'pinia';

import { useContentStore } from '../../app/store/useContentStore';
import { useDistanceStore } from '../../app/store/useDistanceStore';
import { useMainContentStore } from '../../app/store/useMainContentStore';
import { useMapStore } from '../../app/store/useMapStore';

import useMarker from './useMarker';
import { getDistance } from '../lib/getDistance';
import { userMarkerTemplate } from '../lib/createMarkerTemplate';
import { CENTER_POSITION } from '../constants/centerPosition';
import { useGameStore } from '../../app/store/useGameStore';

const { naver } = window;
let map;
let userMarker;
let polyline;
const contentMarkerList = [];

const POLY_LINE_STYLE = {
  strokeWeight: 7,
  strokeStyle: 'shortdash',
  strokeColor: '#3f5dff',
};

const useMap = () => {
  const { clearSelectedContent, setSelectedContent } = useContentStore();
  const { categoryRef, selectedContentRef } = storeToRefs(useContentStore());
  const { setDistance, setDirection } = useDistanceStore();
  const { mainContentList } = storeToRefs(useMainContentStore());
  const { gameListRef } = storeToRefs(useGameStore());

  const { isPositionLoadingRef, userPositionRef } = storeToRefs(useMapStore());

  const { getLogoMarkerIcon } = useMarker();

  const MAP_OPTION = {
    center: CENTER_POSITION,
    zoom: 16,
    zoomControl: false,
  };
  const isUserMarker = ref(!!userMarker);

  const createMap = () => {
    map = new naver.maps.Map('map', MAP_OPTION);
  };

  const deleteMarkerList = ({ markerList }) => {
    if (markerList) {
      for (const marker of markerList) {
        marker.setMap(null);
      }
      markerList.splice(0, 0);
    }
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
  const createUserMarker = ({ lat, lng }) => {
    const position = new naver.maps.LatLng(lat, lng);
    userMarker = new naver.maps.Marker({
      position: position,
      map: map,
      icon: {
        title: 'userPosition',
        content: userMarkerTemplate({ title: 'userPosition' }),
        size: new naver.maps.Size(38, 58),
        anchor: new naver.maps.Point(40, 75),
      },
    });
    userMarker.setMap(map);
  };

  const updateUserMarker = ({ lat, lng }) => {
    const position = new naver.maps.LatLng(lat, lng);
    userMarker.setPosition(position);
  };

  const handleContentMarkerClick = ({ marker, content }) => {
    map.panTo(marker.getPosition(), { duration: 500 });
    setSelectedContent({ content });
  };

  const createContentMarker = ({ contentList, isTagging }) => {
    deleteMarkerList({ markerList: contentMarkerList });

    for (const content of contentList) {
      if (!content.latLng) continue;
      const { lat, lng } = content.latLng;
      const position = new naver.maps.LatLng(lat, lng);
      const marker = new naver.maps.Marker({
        position: position,
        map: map,
        icon: getLogoMarkerIcon({
          title: content.contentType === 1 ? 'docent' : 'game',
          isTagging: isTagging ?? false,
        }),
      });
      marker.setMap(map);
      naver.maps.Event.addListener(marker, 'click', () =>
        handleContentMarkerClick({
          marker: marker,
          content: content,
        })
      );
      contentMarkerList.push(marker);
    }
  };
  const setMapCenterByUserMarker = () => {
    if (userMarker && map) {
      const userMarkerPosition = userMarker.getPosition();

      map.panTo(userMarkerPosition, { duration: 500 });
    } else {
      console.warn('유저의 위치를 받아오는 중입니다. 조금만 기다려주세요.');
    }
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

  const createContentMarkerByCategory = () => {
    const isTagging = categoryRef.value !== 0;
    if (categoryRef.value === 1) {
      createContentMarker({
        contentList: mainContentList.value,
        isTagging: isTagging,
      });
    } else if (categoryRef.value === 2) {
      createContentMarker({
        contentList: gameListRef.value,
        isTagging: isTagging,
      });
    } else {
      createContentMarker({
        contentList: [...mainContentList.value, ...gameListRef.value],
        isTagging: isTagging,
      });
    }
  };

  const watchErrorCallback = () => {
    if (userMarker) userMarker.setMap(null);

    userMarker = null;
  };

  watchEffect(() => {
    if (selectedContentRef.value) {
      setTimeout(() => {
        deleteMarkerList({ markerList: contentMarkerList });
        createContentMarker({
          contentList: [selectedContentRef.value],
          isTagging: true,
        });

        if (userMarker) {
          getUserPorisiton()
            .then((result) => {
              polyline = createPolyline({ start: result, end: selectedContentRef.value.latLng });

              const { lat: lat1, lng: lng1 } = userPositionRef.value;
              const { lat: lat2, lng: lng2 } = selectedContentRef.value.latLng;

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
      }, 100);
    } else {
      createContentMarkerByCategory();
      if (polyline) {
        polyline.setMap(null);
        polyline = null;
      }
    }
  });

  watch(userPositionRef, () => {
    if (!userPositionRef.value) {
      console.warn('유저의 위치 정보를 아직 받아오지 못했습니다.');
      polyline.setMap(null);
      polyline = null;
    } else {
      if (selectedContentRef.value) {
        getUserPorisiton()
          .then((result) => {
            if (polyline) polyline.setMap(null);
            polyline = createPolyline({ start: result, end: selectedContentRef.value.latLng });

            const { lat: lat1, lng: lng1 } = userPositionRef.value;
            const { lat: lat2, lng: lng2 } = selectedContentRef.value.latLng;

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
    }
  });

  watch(categoryRef, () => {
    createContentMarkerByCategory();
  });

  onMounted(async () => {
    await nextTick();
    if (!userPositionRef.value) isPositionLoadingRef.value = false;
    createMap();
    createContentMarkerByCategory();
  });

  const cleanup = () => {
    map = null;
    userMarker = null;
    categoryRef.value = 0;
    deleteMarkerList({ marker: contentMarkerList });
    clearSelectedContent();
  };

  onBeforeUnmount(cleanup);

  return {
    watchSuccessCallback,
    watchErrorCallback,
    setMapCenterByUserMarker,
  };
};

export default useMap;
