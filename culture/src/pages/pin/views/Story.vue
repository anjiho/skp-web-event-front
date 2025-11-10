<script setup>
import { useRoute } from 'vue-router';
import { computed, ref } from 'vue';
import src from '../app/constants/getImage';

import Story1 from '../features/story/Story1.vue';
import Story2 from '../features/story/Story2.vue';
import Story3 from '../features/story/Story3.vue';

const route = useRoute();

const currentSrc = ref(src.STORY_1);
const isTransition = ref(false);

const step = computed(() => +route.params?.step || 3);

const getStoryComponent = computed(() => {
  switch (step.value) {
    case 1:
      return Story1;
    case 2:
      return Story2;
    case 3:
      return Story3;
    default:
      return Story1;
  }
});
</script>

<template>
  <main class="story-page">
    <Transition name="fade" mode="out-in">
      <component :is="getStoryComponent" class="story-image" :class="{ fade: isTransition }" :src="currentSrc" alt="" />
    </Transition>
  </main>
</template>

<style scoped>
.story-page {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: black;
}

.story-image {
  width: 100%;
  height: 100%;
  transition: opacity 0.5s ease;
}

.fade {
  opacity: 0;
}
</style>
