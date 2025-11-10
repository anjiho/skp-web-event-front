<script setup>
import SpeakerButton from './SpeakerButton.vue';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import BikiProfile from '@/pages/gwangju/shared/icons/mainIcon/BikiProfile.vue';

const { isKorean } = storeToRefs(useLanguageStore());
</script>
<template>
  <header class="header title-16px">
    <div class="title-container">
      <div class="biki-profile">
        <BikiProfile />
      </div>

      <h1 v-if="isKorean" class="header-title">비키</h1>
      <h1 v-else class="header-title">Biki</h1>
      <SpeakerButton />
    </div>
  </header>
</template>
<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background-color: var(--color-white);
  color: var(--color-black);
  display: flex;
  justify-content: space-between;
  align-items: center;
  touch-action: none;
  z-index: 998;
  padding: 16px 16px 16px 16px;
}

.mute-button {
  position: absolute;
  width: 40px;
  height: 40px;
  right: 9px;
}

.title-container {
  display: flex;
  gap: 8px;
  align-items: center;
}

.header-title {
  font-size: 21px;
  line-height: 24px;
  letter-spacing: -0.5px;
  font-weight: 600;
}
.biki-profile {
  position: relative;
  top: 3px;
}
</style>
