<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

import Button from '../../../shared/components/Button.vue';
import SettingIcon from '../../../shared/icons/SettingIcon.vue';
import MapIcon from '../../../shared/icons/MapIcon.vue';
import ChatIcon from '../../../shared/icons/ChatIcon.vue';

const router = useRouter();
const { isKorean } = storeToRefs(useLanguageStore());
const tabRef = ref(router.currentRoute.value.name);

const handleSettingClick = () => {
  router.push('/home');
};
const handleMapClick = () => {
  router.push('/content-map');
};
const handleChatClick = () => {
  router.push('/content-chat');
};
</script>
<template>
  <nav class="bottom-navigation">
    <Button
      class="button"
      :class="tabRef === 'Home' ? 'bottom-navigation-button-active' : 'bottom-navigation-button'"
      @click="handleSettingClick"
      :label="isKorean ? '홈' : 'Home'"
      :icon="SettingIcon"
      iconSize="icon-md"
      labelSize="bottom-navigation-label"
    />
    <Button
      class="button"
      :class="tabRef === 'Map' ? 'bottom-navigation-button-active' : 'bottom-navigation-button'"
      @click="handleMapClick"
      :label="isKorean ? '지도' : 'Map'"
      :icon="MapIcon"
      iconSize="icon-md"
      labelSize="bottom-navigation-label"
    />
    <Button
      class="button"
      :class="tabRef === 'Chat' ? 'bottom-navigation-button-active' : 'bottom-navigation-button'"
      @click="handleChatClick"
      :label="isKorean ? '추천' : 'Suggest'"
      :icon="ChatIcon"
      iconSize="icon-md"
      :labelSize="'bottom-navigation-label'"
    />
  </nav>
</template>
<style scoped>
.bottom-navigation {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: calc(8 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
  background-color: var(--color-white);
  z-index: 9;
}

.bottom-navigation-button-active {
  color: var(--color-black);
  fill: var(--color-black);
  height: 100%;
  width: 64px;
}
.bottom-navigation-button {
  height: 100%;
  width: 64px;
  color: var(--color-gray-30);
  fill: var(--color-gray-30);
  z-index: 9;
}
</style>
