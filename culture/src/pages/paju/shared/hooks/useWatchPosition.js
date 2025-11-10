import { storeToRefs } from 'pinia';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';
import { useMapStore } from '../../app/store/useMapStore';

const useWatchPosition = ({ successCallback, errorCallback }) => {
  const { isPositionLoadingRef, isWatchPositionRef } = storeToRefs(useMapStore());

  const posRef = ref(null);
  const watchIdRef = ref(null);

  const options = {
    enableHighAccuracy: true,
    maximumAge: 0,
  };

  const onSuccess = (result) => {
    const pos = result.coords;
    posRef.value = pos;
    isPositionLoadingRef.value = false;
    if (successCallback) {
      successCallback({
        lat: posRef.value.latitude,
        lng: posRef.value.longitude,
        heading: posRef.value.heading,
      });
    } else {
      console.warn('successCallback is undefined');
    }
  };

  const onError = (error) => {
    if (errorCallback) {
      errorCallback();
      watchIdRef.value = null;
      const errorMessages = {
        1: '위치 정보를 허용해주세요',
        2: '사용할 수 없는 위치입니다.',
        3: '타임아웃이 발생하였습니다',
        default: '오류가 발생하였습니다.',
      };
      console.warn(errorMessages[error.code] || errorMessages.default);
    } else {
      console.warn('errorCallback is undefinde');
    }
  };

  const startWatchPosition = () => {
    if (!watchIdRef.value) {
      watchIdRef.value = navigator.geolocation.watchPosition(onSuccess, onError, options);
    } else {
      return false;
    }
  };

  const clearWatchPosition = () => {
    if (watchIdRef.value !== null) {
      navigator.geolocation.clearWatch(watchIdRef.value);
      watchIdRef.value = null;
    }
  };
  const setWatchState = ({ state }) => {
    if (state === 'granted') {
      isWatchPositionRef.value = true;
      startWatchPosition();
    } else if (state === 'prompt') {
      isWatchPositionRef.value = true;
      startWatchPosition();
    } else if (state === 'denied') {
      isWatchPositionRef.value = false;
    }
  };

  const getWatchState = () => {
    if ('permissions' in navigator) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        setWatchState({ state: result.state });
        result.onchange = () => {
          setWatchState({ state: result.state });
        };
      });
    } else {
      alert('지원되지 않는 브라우저입니다.');
    }
  };

  const checkPositionLoading = () => {
    return new Promise((resolve) => {
      const intervalId = setInterval(() => {
        if (!isPositionLoadingRef.value) {
          resolve(intervalId);
        }
      }, 100);
    });
  };

  onMounted(() => {
    getWatchState();
    checkPositionLoading().then((intervalId) => {
      clearInterval(intervalId);
    });
  });

  onBeforeUnmount(clearWatchPosition);

  onBeforeRouteLeave(clearWatchPosition);

  return {
    posRef,
    isWatchPositionRef,
    startWatchPosition,
    getWatchState,
    isPositionLoadingRef,
  };
};

export default useWatchPosition;
