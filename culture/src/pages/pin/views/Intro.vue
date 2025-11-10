<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Intro1 from '../features/intro/Intro1.vue';
import Intro2 from '../features/intro/Intro2.vue';
const route = useRoute();
const step = computed(() => +route.params?.step);
</script>
<template>
  <main class="intro-page scroll">
    <TransitionGroup name="fade">
      <Intro1 v-if="step === 1" />
      <Intro2 v-if="step === 2" />
    </TransitionGroup>
  </main>
</template>

<style scoped>
.intro-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow-y: scroll;
  touch-action: none;
}
</style>
