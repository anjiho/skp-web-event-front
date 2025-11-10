<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import useKeyword from '../../shared/hooks/useKeyword';
import KeywordSelector from '../../shared/components/KeywordSelector.vue';
import Button from '../../shared/components/Button.vue';
import LogoIcon from '../../shared/icons/paju/LogoIcon.vue';
import LeftArrow from '../../shared/icons/LeftArrow.vue';
import { useAudioStore } from '../../shared/lib/useAudioStore';
import { S3 } from '../../app/constants/CONFIG';

const audioStore = useAudioStore();
const { loadDocentAudio } = audioStore;

const isLoading = ref(false);
const modelName = ref('');

const idToCharacterMap = {
  1: 'bearBlue',
  2: 'bearGreen',
  3: 'bearYellow',
  4: 'bearRed',
  5: 'catBlue',
  6: 'catGreen',
  7: 'catYellow',
  8: 'catRed',
  9: 'rabbitBlue',
  10: 'rabbitGreen',
  11: 'rabbitYellow',
  12: 'rabbitRed',
};
const models = Object.values(idToCharacterMap);

let submitTimer = null;
const router = useRouter();
const {
  keywordGroupRef,
  addSelectedKeywordList,
  getIsSelected,
  selectedKeywordList,
  setSelectedKeyword,
  getKeywordName,
} = useKeyword({
  groupSizes: [4, 4, 4],
});

const isButtonActive = computed(() => selectedKeywordList.value.length !== 0);

const isKeywordSelector = ref(true);
const handleKeywordClick = (id) => {
  addSelectedKeywordList(id);
};

function getModelBySelectedIds(selectedIds) {
  selectedIds.sort((a, b) => a - b);

  const key = selectedIds.join('-');

  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash << 5) - hash + key.charCodeAt(i);
    hash |= 0;
  }

  const index = Math.abs(hash) % models.length;
  return models[index];
}

const handleSubmitClick = () => {
  isLoading.value = true;
  const selectedIds = Object.values(selectedKeywordList.value);

  if (selectedIds.length === 1) {
    modelName.value = idToCharacterMap[selectedIds[0]];
  } else {
    modelName.value = getModelBySelectedIds(selectedIds);
  }
  localStorage.setItem('myCharacter', modelName.value);

  isKeywordSelector.value = false;

  selectedKeywordList.value.forEach((keyword) => {
    setSelectedKeyword(keyword.id);
  });

  submitTimer = setTimeout(() => {
    isLoading.value = false;
  }, 3000);
};

const handleStartClick = () => {
  router.push({
    name: 'Home',
  });
};

const handlePrevClick = () => {
  if (!isKeywordSelector.value) {
    isKeywordSelector.value = true;
  } else {
    router.go(-1);
  }
};

onMounted(() => {
  loadDocentAudio();
});

onUnmounted(() => {
  if (submitTimer) {
    clearTimeout(submitTimer);
  }
});
</script>
<template>
  <main class="keyword-page">
    <video
      v-if="!isKeywordSelector"
      class="char-loading"
      autoplay
      muted
      playsinline
      :src="`${S3}/LOADING/char/${modelName}.mp4`"
    />
    <header class="keyword-header">
      <Button @click="handlePrevClick" :icon="LeftArrow" :iconSize="'arrow'" />
    </header>

    <section v-if="isKeywordSelector && !isLoading" class="guide-section">
      <div class="logo">
        <LogoIcon />
      </div>

      <div class="text-container text-lg text-bold">
        <p class="text">나를 표현하는 단어를</p>
        <p class="text">1~3가지 선택해주세요.</p>
      </div>
    </section>

    <section v-show="!isKeywordSelector" class="guide-section">
      <div class="logo">
        <LogoIcon />
      </div>

      <div class="text-container text-lg text-bold">
        <p class="text">나의 캐릭터, 마음에 드세요?</p>
        <p class="text">이제 가이드를 매칭해드릴게요.</p>
      </div>
    </section>

    <Button
      v-if="isKeywordSelector && !isLoading"
      label="선택 완료"
      @click="handleSubmitClick"
      class="button md submit-button main text-md"
      labelSize="text-bold"
      :class="isButtonActive ? 'main' : 'disable'"
      :disabled="!isButtonActive"
    />
    <Button
      v-if="!isLoading && !isKeywordSelector"
      label="시작하기"
      @click="handleStartClick"
      class="main md start-button text-md"
      labelSize="text-bold"
    />

    <KeywordSelector
      v-if="isKeywordSelector"
      class="keyword-selector text-sm"
      :keywordGroupRef="keywordGroupRef"
      :handleKeywordClick="handleKeywordClick"
      :getIsSelected="getIsSelected"
    />

    <section v-if="!isKeywordSelector" class="selected-keyword-section">
      <Button
        v-for="keyword in selectedKeywordList"
        :key="keyword.id"
        class="chip-keyword chip-selected bounce text-md"
        :label="getKeywordName(keyword)"
      />
    </section>
  </main>
</template>

<style scoped>
.keyword-page {
  width: 100vw;
  height: 100vh;
  background-color: var(--color-white);
  touch-action: none;
}

.keyword-selector {
  position: fixed;
  top: 60%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.selected-keyword-section .chip-keyword:nth-child(1) {
  position: fixed;
  top: 40%;
  left: 73%;
  transform: translate(-50%, -50%);
}

.selected-keyword-section .chip-keyword:nth-child(2) {
  position: fixed;
  top: 55%;
  left: 25%;
  transform: translate(-50%, 0);
}

.selected-keyword-section .chip-keyword:nth-child(3) {
  position: fixed;
  top: 65%;
  left: 75%;
  transform: translate(-50%, -50%);
}

.submit-button {
  position: fixed;
  top: 90%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
}

.guide-section {
  position: fixed;
  top: 20%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.text-container {
  width: 100vw;
  text-wrap: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

.text {
  width: 100%;
  text-align: center;
}

.logo {
  width: 28px;
  height: 28px;
  margin-bottom: 5px;
}

@keyframes bounce {
  0%,
  100% {
    margin-top: -10px;
    opacity: 0.5;
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }

  50% {
    margin-top: 0;
    opacity: 1;
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

.bounce {
  animation: bounce 1s infinite;
}

.keyword-header {
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 15px 0 7px;
}

.arrow {
  color: black;
  padding: 4px;
}

.skip {
  height: 40px;
}

.start-button {
  position: fixed;
  top: 90%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
}
.char-loading {
  position: fixed;
  top: 53%;
  left: 50%;
  width: 320px;
  height: 320px;
  transform: translate(-50%, -50%);
}
</style>
