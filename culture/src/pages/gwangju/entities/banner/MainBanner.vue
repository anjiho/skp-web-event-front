<script setup>
import BannerModel from '@/pages/gwangju/shared/components/banner/BannerModel.vue';
import MainBannerText from '@/pages/gwangju/shared/components/banner/MainBannerText.vue';
import MainBannerTextEng from '../../shared/components/banner/MainBannerTextEng.vue';
import MainBannerBackground from '../../shared/components/banner/MainBannerBackground.vue';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { storeToRefs } from 'pinia';

const { isKorean } = storeToRefs(useLanguageStore());
</script>
<template>
  <div class="banner-container">
    <BannerModel class="banner-model" />
    <MainBannerBackground class="banner-background" />
    <TransitionGroup name="list">
      <MainBannerText v-if="isKorean" class="banner-text" :key="'korean'" />
      <MainBannerTextEng v-if="!isKorean" class="banner-text" :key="'english'" />
    </TransitionGroup>
  </div>
</template>
<style scoped>
.banner-container {
  width: 100%;
  height: 120px;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.banner-background {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}
.banner-text {
  position: absolute;
  left: 50%;
  transform: translateX(-25%);
  z-index: 1;
}
.banner-model {
  position: absolute;
  left: 50%;
  top: 12px;
  transform: translateX(-160%);
  z-index: 1;
}
</style>
