<script setup>
import { useOnboardingStore } from '../../app/store/useOnboardingStore';
import Button from '../../shared/components/Button.vue';
const { nextStep } = useOnboardingStore();

const handleSubmitClick = () => {
  nextStep();
};
</script>

<template>
  <main class="complate-page">
    <div>모델</div>
    <Button label="선택 완료" @click="handleSubmitClick" class="lg black" />
  </main>
</template>
<style scoped>
.complate-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
