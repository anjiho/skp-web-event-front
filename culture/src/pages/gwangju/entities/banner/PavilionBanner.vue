<script setup>
import PavilionBackground from '../../shared/components/banner/PavilionBackground.vue';
import PavilionBannerText from '../../shared/components/banner/PavilionBannerText.vue';
import PavilionBannerTextEng from '../../shared/components/banner/PavilionBannerTextEng.vue';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { storeToRefs } from 'pinia';
import PavilionModel from '../../shared/components/banner/PavilionModel.vue';

const { isKorean } = storeToRefs(useLanguageStore());
</script>
<template>
  <div class="banner-container">
    <PavilionModel class="banner-model" />
    <PavilionBackground class="banner-background" />
    <TransitionGroup name="fade">
      <PavilionBannerText v-if="isKorean" class="banner-text" key="banner-text" />
      <PavilionBannerTextEng v-if="!isKorean" class="banner-text" key="banner-text" />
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
  transform: translateX(-70%);
  z-index: 1;
}
.banner-model {
  position: absolute;
  left: 50%;
  top: 12px;
  transform: translateX(65%);

  z-index: 1;
}
</style>
