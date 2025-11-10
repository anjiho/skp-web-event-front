<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import Guide from '../../entities/onboarding/components/Guide.vue';
import useKeyword from '../../shared/hooks/useKeyword';
import KeywordSelector from '../../shared/components/KeywordSelector.vue';
import Button from '../../shared/components/Button.vue';
import LeftArrow from '../../shared/icons/LeftArrow.vue';
import Header from '../../features/onboarding/components/Header.vue';
const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();

const groupSizes = [3, 3, 3, 3, 3, 3, 3];
const { addSelectedKeywordList, keywordGroupRef, getIsSelected, selectedKeywordList } = useKeyword({ groupSizes });
const isButtonActive = computed(() => selectedKeywordList.value.length >= 1);

const handleSubmitClick = () => {
  if (selectedKeywordList.value.length >= 1) {
    localStorage.setItem('selectedKeywordList', JSON.stringify(selectedKeywordList.value));
    router.push('/content-chat');
  }
};

const handleKeywordClick = (id) => {
  addSelectedKeywordList(id);
};

const handleBack = () => {
  router.back();
};
</script>

<template>
  <main class="onboarding-page">
    <Header class="keyword-header" />
    <Button class="back-button icon-lg" @click="handleBack" :icon="LeftArrow" iconSize="icon-md" />
    <Guide
      class="keyword-guide title-16px"
      :guide="
        isKorean
          ? ['관심있는 분야를', '최대 3가지 선택해주세요.']
          : ['Choose 3 or fewer keywords', 'that you are interested in.']
      "
    />
    <KeywordSelector
      class="onboarding-keyword"
      :keywordGroupRef="keywordGroupRef"
      :handleKeywordClick="handleKeywordClick"
      :getIsSelected="getIsSelected"
    />
    <Button
      class="onboarding-button"
      @click="handleSubmitClick"
      :class="{ 'black md': isButtonActive, 'disable md': !isButtonActive }"
      :disabled="!isButtonActive"
      :label="isKorean ? '선택 완료' : 'Done'"
    />
  </main>
</template>

<style scoped>
.keyword-header {
  width: 100%;
  height: 40px;
  padding: 6px;
}
.onboarding-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: calc(100 * var(--vh));

  overflow-x: hidden;
  touch-action: none;
}

.onboarding-button {
  position: fixed;
  bottom: calc(5 * var(--vh));
  transition: 0.3s background-color;
}

.logo {
  width: 40px;
  height: 40px;
}

.keyword-section {
  position: fixed;
  top: 55%;
  left: 50%;
  width: 100%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100%;
  height: calc(60 * var(--vh));
  padding-top: 30px;
}

.keyword-article-odd::-webkit-scrollbar,
.keyword-article-even::-webkit-scrollbar {
  display: none;
  /* Chrome, Safari, Opera */
}
.back-button {
  position: fixed;
  top: calc(3 * var(--vh));
  left: 10px;
}
.keyword-header {
  position: relative;
  top: calc(2 * var(--vh));
  width: 304px;
  margin: 0 12px calc(5 * var(--vh)) 0;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}
.keyword-guide {
  position: relative;
  top: calc(2 * var(--vh));
  height: calc(10 * var(--vh));
}
</style>
