<script setup>
import { ref, onMounted } from 'vue';
import CloseIcon from '../icons/CloseIcon.vue';
import Image from './Image.vue';

const props = defineProps({
  imageList: Array,
  clickImageIndex: Number,
});

const carouselRef = ref(null);

onMounted(() => {
  if (carouselRef.value) {
    const targetImage = carouselRef.value.children[props.clickImageIndex];

    if (targetImage) {
      targetImage.scrollIntoView({ inline: 'center' });
    }
  }
});
</script>

<template>
  <div class="location-image-container">
    <CloseIcon class="close-button" />
    <div class="carousel-container">
      <div class="carousel scroll" ref="carouselRef">
        <Image v-for="(image, index) in props.imageList" class="location-image" :key="index" :src="image" alt="" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.location-image-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: calc(100 * var(--vh));
  aspect-ratio: 9 / 16;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0.7);
}

.carousel-container {
  overflow: hidden;
  width: 100vw;
}

.carousel {
  display: flex;
  scroll-snap-type: x mandatory;
  overflow-x: scroll;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-x;
}
.location-image {
  flex: 0 0 100%;
  scroll-snap-align: center;
  width: 100vw;
}

.image-container {
  display: flex;
}

.close-button {
  position: fixed;
  top: 5px;
  left: 5px;
  color: white;
}
</style>
