<script setup>
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import Header from '../../features/onboarding/components/Header.vue';
import Button from '../../shared/components/Button.vue';
import Guide from '../../entities/onboarding/components/Guide.vue';
const router = useRouter();
const { setInitLanguange } = useLanguageStore();

const handleLanguageClick = ({ language }) => {
  setInitLanguange({ language });

  localStorage.setItem('isFirstTime', 'true');

  router.push('/welcome');
};
</script>
<template>
  <main class="language-page">
    <Header class="header" />

    <Guide class="language-guide" :guide="['언어를 선택해주세요.']" />
    <div class="button-container">
      <Button class="language-button" @click="handleLanguageClick({ language: 'ko' })" label="한국어" />
      <Button class="language-button" @click="handleLanguageClick({ language: 'en' })" label="English" />
    </div>
  </main>
</template>
<style scoped>
.language-page {
  position: relative;
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  gap: 40px;
  flex-direction: column;
  align-items: center;
}

.header {
  position: fixed;
  top: calc(2 * var(--vh));
  width: 304px;
  margin: 0 12px calc(5 * var(--vh)) 0;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}

.language-guide {
  position: absolute;
  top: calc(30 * var(--vh));
  height: calc(15 * var(--vh));
}

.button-container {
  position: absolute;
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 12px;
  bottom: calc(2 * var(--vh));
  font-weight: 500;
}

.language-button {
  display: flex;
  width: 280px;
  height: 56px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: 4px;
  background-color: var(--color-black);
  color: var(--color-white);
}
</style>
