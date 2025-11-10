<script setup>
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';

import { defineProps, defineEmits } from 'vue';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useMainContentStore } from '../../app/store/useMainContentStore';

const props = defineProps({
  contentId: String,
});

const emit = defineEmits(['content-init']);

const { addContentToCompleted } = useMainContentStore();

const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();
const navigateToLocation = () => {
  let contentClearArray = localStorage.getItem('contentClearArray');

  if (contentClearArray) {
    contentClearArray = JSON.parse(contentClearArray);
  } else {
    contentClearArray = [];
  }

  const contentKey = 'docent' + props.contentId;

  if (contentClearArray.length < 4 && !contentClearArray.includes(contentKey)) {
    contentClearArray.push(contentKey);
    localStorage.setItem('contentClearArray', JSON.stringify(contentClearArray));
  }

  addContentToCompleted({ id: +props.contentId });

  router.push({
    name: 'MainChat',
    query: { completeId: props.contentId },
  });
};

const restart = () => {
  emit('content-init');
  const iframe = document.querySelector('.ar-scene');
  iframe.contentWindow.postMessage({ action: 'delete' }, '*');
};
</script>

<template>
  <div class="overlay">
    <div class="bottom-bar text-sm">
      <p v-if="isKorean">컨텐츠를 다시 시작하려면 다시 시작을</p>
      <p v-else>Tap Restart to start over.</p>
      <p v-if="isKorean">컨텐츠를 종료하려면 완료를 누르세요.</p>
      <p v-else>Tap Done to exit the content</p>
      <div class="button-group">
        <button class="button button-one text-semi-bold" @click="restart">
          {{ isKorean ? '다시 시작' : 'Restart' }}
        </button>
        <button class="button button-two text-semi-bold" @click="navigateToLocation">
          {{ isKorean ? '완료' : 'Done' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: calc(var(--vh) * 20);
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: var(--color-black);
  z-index: 1000;
  padding-bottom: 16px;
  box-sizing: border-box;
  border-radius: 24px 24px 0 0;
}

.bottom-bar {
  width: 100%;
  text-align: center;
  padding: calc(3 * var(--vh)) 20px 20px 20px;
  position: absolute;
  bottom: 0;
}

.bottom-bar p {
  color: var(--color-black);
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.5px;
  margin: 0;
}

.button-group {
  margin-top: calc(3 * var(--vh));
  display: flex;
  justify-content: center;
  gap: 10px;
}

.button {
  width: 144px;
  height: 46px;
  cursor: pointer;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  border-radius: 40px;
}

.button-one {
  color: var(--color-var(--color-black));
  border: 1px solid var(--color-primary-400);
}

.button-two {
  background-color: var(--color-primary-400);
  color: var(--color-var(--color-black));
}
</style>
