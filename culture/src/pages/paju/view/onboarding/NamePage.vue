<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import useKeyword from '../../shared/hooks/useKeyword';
import Input from '../../shared/components/Input.vue';
import Button from '../../shared/components/Button.vue';
import TopNavigation from '../../features/onboarding/TopNavigation.vue';
import { useOnboardingStore } from '../../app/store/useOnboardingStore';
import { storeToRefs } from 'pinia';
const router = useRouter();
const { nextStep, prevStep } = useOnboardingStore();
const { nameRef, stepRef } = storeToRefs(useOnboardingStore());

const isButtonActive = computed(() => {
  return nameRef.value.length !== 0;
});

const handleSubmitClick = () => {
  localStorage.setItem('name', nameRef.value);
  nextStep();
};
</script>
<template>
  <main class="name-page">
    <div class="name-input-container">
      <Input label="이름" placeholder="이름을 입력해주세요" v-model="nameRef" />
      <Button
        @click="handleSubmitClick"
        label="작성 완료"
        class="lg button"
        :class="{ black: isButtonActive, 'gray-20': !isButtonActive }"
        :disabled="!isButtonActive"
      />
    </div>
  </main>
</template>
<style scoped>
.name-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  height: calc(100 * var(--vh));
}
</style>
