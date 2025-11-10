<script setup>
import { useSetVh } from './shared/hooks/useSetVh';
import { ref, onMounted } from "vue";
import { UAParser } from 'ua-parser-js';
useSetVh();

let appVersion = window.navigator.userAgent;
const parser = new UAParser(appVersion);

const osName = parser.getOS().name;
const osVersionString = parser.getOS().version;
const majorMinorVersion = osVersionString.split('.').slice(0, 2).join('.');
const osVersion = parseFloat(majorMinorVersion);

const isBlock = ref(false);

onMounted(() => {

  if (osName === 'Android' && osVersion < 9) {
    isBlock.value = true;
  }

  if (osName === 'iOS' && osVersion < 14) {
    isBlock.value = true;
  }
});

</script>

<template>
  <div v-if="isBlock" class="block"></div>
  <router-view />
</template>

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
</style>
