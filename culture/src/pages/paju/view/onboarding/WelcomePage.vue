<script setup>
import Slide from '../../shared/components/Slide.vue';
import Button from '../../shared/components/Button.vue';
import { useRouter } from 'vue-router';
import { useOnboardingStore } from '../../app/store/useOnboardingStore';

const router = useRouter();
const { nextStep } = useOnboardingStore();

const handleNextClick = () => {
  nextStep();
};
</script>

<template>
  <main class="welcome-page">
    <Slide />
    <Button @click="handleNextClick" label="다음" />
  </main>
</template>

<style scoped>
.welcome-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  height: calc(100 * var(--vh));
}
</style>
