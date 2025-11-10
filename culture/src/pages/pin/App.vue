<template>
  <div>
    <div v-if="isBlock" class="block"></div>
    <div v-if="isSub" class="sub"></div>
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>
<script>
import { UAParser } from 'ua-parser-js';
import { ref, onMounted } from 'vue';
import src, { loadImage } from './app/constants/getImage';

export default {
  name: 'App',
  setup() {
    let appVersion = window.navigator.userAgent;
    const parser = new UAParser(appVersion);

    const osName = parser.getOS().name;
    const osVersionString = parser.getOS().version;
    const majorMinorVersion = osVersionString.split('.').slice(0, 2).join('.');
    const osVersion = parseFloat(majorMinorVersion);

    const isBlock = ref(false);
    const isSub = ref(false);

    const isLocal = window.location.port !== '';

    const getDomain = () => {
      const protocol = window.location.protocol;
      const hostName = window.location.hostname;

      if (isLocal) return protocol + '//' + hostName + ':' + window.location.port;

      return protocol + '//' + hostName;
    };

    onMounted(() => {
      loadImage();
      if (osName === 'Android' && osVersion < 10) {
        if (osName === 'Android' && osVersion < 9) {
          isBlock.value = true;
        } else {
          isSub.value = true;
          const currentUrl = window.top.location.href;

          let eventId = null;

          if (currentUrl.includes('eventId=')) {
            const matches = currentUrl.match(/eventId=(\d{6})/);
            if (matches && matches.length > 1) {
              eventId = matches[1];
            }
          }
          const arDataKey = 'arData=';
          const startIndex = currentUrl.indexOf(arDataKey) + arDataKey.length;
          let arData = '';
          if (currentUrl.indexOf(arDataKey) !== -1) {
            arData = currentUrl.slice(startIndex);
          }

          let arUrlPath = `/webar/index.html#/?eventId=${encodeURIComponent(eventId)}&arData=${arData}`;
          arUrlPath = `${getDomain()}${arUrlPath}`;

          window.top.location.href = arUrlPath;
        }
      }
      if (osName === 'iOS' && osVersion < 15) {
        if (osName === 'iOS' && osVersion < 11) {
          isBlock.value = true;
        } else {
          isSub.value = true;
          const currentUrl = window.top.location.href;

          let eventId = null;

          if (currentUrl.includes('eventId=')) {
            const matches = currentUrl.match(/eventId=(\d{6})/);
            if (matches && matches.length > 1) {
              eventId = matches[1];
            }
          }
          const arDataKey = 'arData=';
          const startIndex = currentUrl.indexOf(arDataKey) + arDataKey.length;
          let arData = '';
          if (currentUrl.indexOf(arDataKey) !== -1) {
            arData = currentUrl.slice(startIndex);
          }

          let arUrlPath = `/webar/index.html#/?eventId=${encodeURIComponent(eventId)}&arData=${arData}`;
          arUrlPath = `${getDomain()}${arUrlPath}`;

          window.top.location.href = arUrlPath;
        }
      }
    });

    return {
      isBlock,
      isSub,
      src,
    };
  },
};
</script>

<style>
@media screen and (orientation: landscape) and (aspect-ratio > 0.7) {
  body::after {
    content: '가로 모드는 지원하지 않습니다.';
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.9);
    color: white;
    font-size: 20px;
    z-index: 9999;
    white-space: pre-wrap;
  }
}

.block::after {
  content: 'AR의 정상적인 활용을 위해 단말기의 OS 업데이트가 필요합니다. 업데이트후 다시 이용해 주세요.';
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  color: white;
  font-size: 20px;
  z-index: 9999;
  white-space: pre-wrap;
}

.sub::after {
  content: '';
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 1);
  color: white;
  font-size: 20px;
  z-index: 9999;
  white-space: pre-wrap;
}
</style>
