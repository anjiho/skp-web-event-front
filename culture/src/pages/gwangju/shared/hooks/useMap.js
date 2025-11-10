import { onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue';
import { onBeforeRouteLeave, useRoute } from 'vue-router';
import { useContentStore } from '../../app/store/useContentStore';
import { userMarkerTemplate } from '../lib/createMarkerTemplate';
import { storeToRefs } from 'pinia';
import { useExhibitionStore } from '../../app/store/useExhibitionStore';
import {
  BIENNALLE_POLYGON_OPTION,
  BIENNALLE_POLYGON_PATH_LIST,
  YANGNIM_POLYGON_OPTION,
  YANGNIM_POLYGON_PATH_LIST,
} from '../constants/polygonPatchs';
import { GALLERY_MARKER_POSITION_LIST } from '../constants/markerPositions';
import {
  AFRICA_CENTER_POSITION,
  BIENNALE_CENTER_POSITION,
  OCEANIA_CENTER_POSITION,
  PAVILION_CENTER_POSITION,
  YANGNIM_CENTER_POSITION,
  EUROPE_CENTER_POSITION,
  AMERICA_CENTER_POSITION,
  ASIA_CENTER_POSITION,
} from '../constants/centerPosition';
import useMarker from './useMarker';

const { naver } = window;

let contentCenterTimer;
let showSelectedMarkerTimer;
let map;
let userMarker;
const galleryMarkerList = [];
const contentMarkerList = [];

const useMap = () => {
  const route = useRoute();

  const {
    setSelectedContent,
    clearSelectedContent,
    contentChacngeTimer,
    getYangnimContentList,
    findContentById,
    getSameAdressContentList,
    getExhibitionContentList,
    getContentListByPavilionLocation,
  } = useContentStore();
  const { selectedContentRef, detailedLocationRef } = storeToRefs(useContentStore());
  const { exhibitionRef } = storeToRefs(useExhibitionStore());
  const { getLogoMarkerIcon } = useMarker();

  const MAP_OPTION = {
    center: exhibitionRef.value === 'main' ? BIENNALE_CENTER_POSITION : PAVILION_CENTER_POSITION,
    zoom: exhibitionRef.value === 'main' ? 18 : 15,
    zoomControl: false,
  };

  const isUserMarker = ref(!!userMarker);
  const positionRef = ref({ lat: null, lng: null });

  const createMap = () => {
    map = new naver.maps.Map('map', MAP_OPTION);
  };

  const createPolygon = ({ pathList, polygonOption }) => {
    const polygon = new naver.maps.Polygon({
      map: map,
      paths: pathList,
      ...polygonOption,
    });
    return polygon;
  };

  const handleGalleryMarkerClick = ({ detailedLocation, marker, map }) => {
    contentChacngeTimer();
    if (detailedLocationRef.value === detailedLocation) {
      detailedLocationRef.value = '전체';
      deleteMarkerList({ markerList: galleryMarkerList });
      createGalleryMarkerList();
    } else {
      deleteMarkerList({ markerList: galleryMarkerList });
      detailedLocationRef.value = detailedLocation;
      marker.setMap(map);
      marker.setIcon(getLogoMarkerIcon({ title: detailedLocation, isTagging: true }));
    }
  };

  const createGalleryMarkerList = () => {
    for (const galleryInfo of GALLERY_MARKER_POSITION_LIST) {
      const marker = new naver.maps.Marker({
        position: galleryInfo.position,
        map: map,
        icon: getLogoMarkerIcon({ title: galleryInfo.detailedLocation, isTagging: false }),
      });
      naver.maps.Event.addListener(marker, 'click', () =>
        handleGalleryMarkerClick({
          detailedLocation: galleryInfo.detailedLocation,
          marker: marker,
          map: map,
        })
      );
      marker.setMap(map);
      galleryMarkerList.push(marker);
    }
  };
  const deleteMarkerList = ({ markerList }) => {
    if (markerList) {
      for (const marker of markerList) {
        marker.setMap(null);
      }
      markerList.splice(0, 0);
    }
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
        anchor: new naver.maps.Point(19, 58),
      },
    });
    userMarker.setMap(map);
  };

  const updateUserMarker = ({ lat, lng }) => {
    const position = new naver.maps.LatLng(lat, lng);
    userMarker.setPosition(position);
  };

  const handleContentMarkerClick = ({ marker, content }) => {
    const isEmptySelectedContent = selectedContentRef.value.length === 0;
    if (isEmptySelectedContent) {
      if (detailedLocationRef.value === 'Yangnim') {
        const yangnimContentList = getYangnimContentList();
        const sameAdressContentList = getSameAdressContentList({
          address: content.address,
          contentListParam: yangnimContentList,
        });
        marker.setIcon(getLogoMarkerIcon({ title: content.detailedLocation, isTagging: true }));
        setSelectedContent({ contentList: sameAdressContentList });
      }
      if (exhibitionRef.value === 'pavilion') {
        const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilon' });
        const sameAdressContentList = getSameAdressContentList({
          address: content.address,
          contentListParam: pavilionContentList,
        });
        marker.setIcon(getLogoMarkerIcon({ title: content.detailedLocation, isTagging: true }));
        setSelectedContent({ contentList: sameAdressContentList });
      }
    } else if (!isEmptySelectedContent) {
      const contentPosition = new naver.maps.LatLng(selectedContentRef.value[0].latLng);
      const markerPosition = marker.getPosition();
      const isClickEqual = JSON.stringify(contentPosition) === JSON.stringify(markerPosition);

      if (isClickEqual) {
        for (const marker of contentMarkerList) {
          marker.setIcon(getLogoMarkerIcon({ title: marker.icon.title, isTagging: false }));
        }
        clearSelectedContent();
      }
      if (!isClickEqual) {
        for (const marker of contentMarkerList) {
          marker.setIcon(getLogoMarkerIcon({ title: marker.icon.title, isTagging: false }));
        }
        if (detailedLocationRef.value === 'Yangnim') {
          const yangnimContentList = getYangnimContentList();
          const sameAdressContentList = getSameAdressContentList({
            address: content.address,
            contentListParam: yangnimContentList,
          });
          marker.setIcon(getLogoMarkerIcon({ title: content.detailedLocation, isTagging: true }));
          setSelectedContent({ contentList: sameAdressContentList });
        }
        if (exhibitionRef.value === 'pavilion') {
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilon' });
          const sameAdressContentList = getSameAdressContentList({
            address: content.address,
            contentListParam: pavilionContentList,
          });
          marker.setIcon(getLogoMarkerIcon({ title: content.detailedLocation, isTagging: true }));
          setSelectedContent({ contentList: sameAdressContentList });
        }
      }
    }
    map.panTo(marker.getPosition(), { duration: 500 });
  };

  const createContentMarker = ({ contentList, isTagging }) => {
    deleteMarkerList({ marker: contentMarkerList });

    for (const content of contentList) {
      if (!content.latLng) continue;
      const { lat, lng } = content.latLng;
      const position = new naver.maps.LatLng(lat, lng);
      const marker = new naver.maps.Marker({
        position: position,
        map: map,
        icon: getLogoMarkerIcon({ title: content.detailedLocation, isTagging: false }),
      });
      marker.setMap(map);
      naver.maps.Event.addListener(marker, 'click', () =>
        handleContentMarkerClick({
          marker: marker,
          content: content,
          isTagging: isTagging,
        })
      );
      contentMarkerList.push(marker);
    }
  };
  const setMapCenterByUserMarker = () => {
    if (userMarker) {
      const userMarkerPosition = userMarker.getPosition();

      map.panTo(userMarkerPosition, { duration: 500 });
    } else {
      alert('유저의 위치를 받아오는 중입니다.\n조금만 기다려주세요.');
    }
  };
  const creategetLogoMarkerIcon = () => {
    for (const marker of contentMarkerList) {
      marker.setIcon(getLogoMarkerIcon({ title: marker.icon.title, isTagging: false }));
    }
  };
  const createSelectedContentMarker = ({ content }) => {
    for (const marker of contentMarkerList) {
      const markerPosition = marker.position;
      const contentPosition = new naver.maps.LatLng(content.latLng);
      const isEqual = JSON.stringify(markerPosition) === JSON.stringify(contentPosition);
      if (isEqual) {
        marker.setIcon(getLogoMarkerIcon({ title: content.detailedLocation, isTagging: true }));
      } else {
        marker.setIcon(getLogoMarkerIcon({ title: marker.icon.title, isTagging: false }));
      }
    }
  };

  const watchSuccessCallback = ({ lat, lng }) => {
    positionRef.value = { lat: lat, lng: lng };
    isUserMarker.value = !!userMarker;
    if (userMarker) {
      updateUserMarker({
        lat: positionRef.value.lat,
        lng: positionRef.value.lng,
      });
    } else {
      createUserMarker({
        lat: positionRef.value.lat,
        lng: positionRef.value.lng,
      });
    }
  };
  const watchErrorCallback = () => {
    userMarker.setMap(null);
    userMarker = null;
  };

  watchEffect(() => {
    if (exhibitionRef.value === 'main') {
      if (detailedLocationRef.value === '전체') {
        deleteMarkerList({ markerList: galleryMarkerList });
        createGalleryMarkerList();
        return;
      } else {
        for (const marker of galleryMarkerList) {
          if (marker.icon.title === detailedLocationRef.value) {
            deleteMarkerList({ markerList: galleryMarkerList });
            marker.setMap(map);
            marker.setIcon(getLogoMarkerIcon({ title: detailedLocationRef.value, isTagging: true }));
          } else {
            continue;
          }
        }
      }
    }
  });
  watch(
    () => detailedLocationRef.value,
    (newLocation) => {
      if (exhibitionRef.value === 'main') {
        if (newLocation === 'Yangnim') {
          map.panTo(YANGNIM_CENTER_POSITION, { duration: 500 });
        }
        if (newLocation !== 'Yangnim') {
          creategetLogoMarkerIcon();
          map.panTo(BIENNALE_CENTER_POSITION, { duration: 500 });
        }
      } else {
        creategetLogoMarkerIcon();
        if (detailedLocationRef.value === 'Africa') {
          map.panTo(AFRICA_CENTER_POSITION, { duration: 500 });
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilion' });
          const africaContentList = getContentListByPavilionLocation({
            detailLocation: detailedLocationRef.value,
            contentListParam: pavilionContentList,
          });
          deleteMarkerList({ markerList: contentMarkerList });
          createContentMarker({ contentList: africaContentList, isTagging: false });
        } else if (detailedLocationRef.value === 'Oceania') {
          map.panTo(OCEANIA_CENTER_POSITION, { duration: 500 });
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilion' });
          const oceaniaContentList = getContentListByPavilionLocation({
            detailLocation: detailedLocationRef.value,
            contentListParam: pavilionContentList,
          });
          deleteMarkerList({ markerList: contentMarkerList });
          createContentMarker({ contentList: oceaniaContentList, isTagging: false });
        } else if (detailedLocationRef.value === 'Europe') {
          map.panTo(EUROPE_CENTER_POSITION, { duration: 500 });
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilion' });
          const europeContentList = getContentListByPavilionLocation({
            detailLocation: detailedLocationRef.value,
            contentListParam: pavilionContentList,
          });
          deleteMarkerList({ markerList: contentMarkerList });
          createContentMarker({ contentList: europeContentList, isTagging: false });
        } else if (detailedLocationRef.value === 'Asia') {
          map.panTo(ASIA_CENTER_POSITION, { duration: 500 });
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilion' });
          const asiaContentList = getContentListByPavilionLocation({
            detailLocation: detailedLocationRef.value,
            contentListParam: pavilionContentList,
          });
          deleteMarkerList({ markerList: contentMarkerList });
          createContentMarker({ contentList: asiaContentList, isTagging: false });
        } else if (detailedLocationRef.value === 'America') {
          map.panTo(AMERICA_CENTER_POSITION, { duration: 500 });
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilion' });
          const americaContentList = getContentListByPavilionLocation({
            detailLocation: detailedLocationRef.value,
            contentListParam: pavilionContentList,
          });
          deleteMarkerList({ markerList: contentMarkerList });
          createContentMarker({ contentList: americaContentList, isTagging: false });
        } else {
          deleteMarkerList({ markerList: contentMarkerList });
          const pavilionContentList = getExhibitionContentList({ exhibition: 'pavilion' });
          createContentMarker({ contentList: pavilionContentList, isTagging: false });
        }
      }
    }
  );

  watch(
    () => selectedContentRef.value,
    (newContentList) => {
      if (exhibitionRef.value === 'pavilion' || detailedLocationRef.value === 'Yangnim') {
        const content = newContentList[0];
        if (content) {
          if (showSelectedMarkerTimer) showSelectedMarkerTimer = null;
          showSelectedMarkerTimer = setTimeout(() => {
            createSelectedContentMarker({ content: content });
          }, 300);
        } else {
          return false;
        }
      }
    }
  );

  onMounted(() => {
    createMap();
    if (exhibitionRef.value === 'pavilion') {
      detailedLocationRef.value = '전체';
      const pavilonContentList = getExhibitionContentList({ exhibition: 'pavilon' });
      createContentMarker({ contentList: pavilonContentList });
    }
    if (exhibitionRef.value === 'main') {
      detailedLocationRef.value = '전체';
      createPolygon({ pathList: BIENNALLE_POLYGON_PATH_LIST, polygonOption: BIENNALLE_POLYGON_OPTION });
      createPolygon({ pathList: YANGNIM_POLYGON_PATH_LIST, polygonOption: YANGNIM_POLYGON_OPTION });
      createGalleryMarkerList();
      const yangnimContentList = getYangnimContentList();
      createContentMarker({ contentList: yangnimContentList, isTagging: false });
    }
    if (route.params.id !== ':id' && route.params.id !== '') {
      const content = findContentById({ contentId: +route.params.id });

      setSelectedContent({ contentList: [content] });
      if (content.latLng) {
        const contentPosition = new naver.maps.LatLng(content.latLng);
        detailedLocationRef.value = content.detailedLocation;
        if (contentCenterTimer) contentCenterTimer = null;
        contentCenterTimer = setTimeout(() => {
          map.setCenter(contentPosition);
        }, 10);
      } else {
        detailedLocationRef.value = content.detailedLocation;
      }
    }
  });

  const cleanup = () => {
    map = null;
    userMarker = null;
    deleteMarkerList({ marker: contentMarkerList });
    deleteMarkerList({ marker: galleryMarkerList });
    clearSelectedContent();
  };

  onBeforeRouteLeave(cleanup);
  onBeforeUnmount(cleanup);

  return {
    watchSuccessCallback,
    watchErrorCallback,
    setMapCenterByUserMarker,
  };
};

export default useMap;
