<script setup>
import 'vue3-carousel/dist/carousel.css';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { Carousel, Slide } from 'vue3-carousel';
import { useExhibitionStore } from '@/pages/gwangju/app/store/useExhibitionStore';
import { useLanguageStore } from '@/pages/gwangju/app/store/useLanguageStore';
import Button from '@/pages/gwangju/shared/components/Button.vue';
import RectangleIcon from '@/pages/gwangju/shared/icons/biennalle/RectangleIcon.vue';

import { SLIDE_0, SLIDE_1 } from '../../../shared/resources/slide';
import Right2Arrow from '@/pages/gwangju/shared/icons/Right2Arrow.vue';
import Image from '@/pages/gwangju/shared/components/Image.vue';

const { setExhibition } = useExhibitionStore();
const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();

const SLIDE_INFO = [
  {
    id: 0,
    imageUrl: SLIDE_0,
    label: isKorean.value ? '본전시 시작하기' : 'View Main Exhibition',
    click: () => {
      setExhibition({ exhibition: 'main' });
      router.push('/onboarding-keyword');
    },
    class: 'submit-button black',
  },
  {
    id: 1,
    imageUrl: SLIDE_1,
    label: isKorean.value ? '파빌리온 시작하기' : 'View Pavilion',
    click: () => {
      localStorage.setItem('isFirstTime', 'true');
      setExhibition({ exhibition: 'pavilion' });
      router.push('/onboarding-keyword');
    },
    class: 'submit-button black ',
  },
];

const breakpoints = {
  300: {
    itemsToShow: 1.2,
    snapAlign: 'center',
  },
};
</script>

<template>
  <Carousel :breakpoints="breakpoints">
    <Slide v-for="slide in SLIDE_INFO" :key="slide.id">
      <div class="carousel__item">
        <div class="carousel-image-container">
          <Image class="carousel-image" :src="slide.imageUrl" />
          <RectangleIcon class="left-top" />
          <RectangleIcon class="right-bottom" />
        </div>
        <Button
          :label="slide.label"
          @click="slide.click"
          :class="slide.class"
          :icon="Right2Arrow"
          class="label-14px"
          :iconSize="'arrow'"
        />
      </div>
    </Slide>

    <template #addons> </template>
  </Carousel>
</template>

<style scoped>
.carousel__viewport {
  overflow: scroll;
}
.carousel__item {
  min-height: calc(50 * var(--vh));
  width: 100%;
  background-color: var(--color-white);
  font-size: 20px;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
}

.carousel__slide {
  padding: 10px;
}
.carousel-image-container {
  position: relative;
  display: flex;
  justify-content: center;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--color-white);
  width: calc(35 * var(--vh));
  min-height: calc(50 * var(--vh));
  height: calc(50 * var(--vh));
  z-index: 1;
}

.carousel-image {
  width: 100%;
  height: 100%;
  background-color: var(--color-white);
  z-index: 1;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);
}

.submit-button {
  width: 100%;
  height: 56px;
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-between;
  margin-top: 30px;
  padding: 0 13px 0 23px;
  border-radius: 4px;
}

.left-top {
  position: absolute;
  z-index: -1;
  left: -5px;
  top: -8px;
}

.right-bottom {
  position: absolute;
  z-index: -1;
  right: -6px;
  bottom: -6px;
}

.arrow {
  position: relative;
  left: 10px;
}
</style>
