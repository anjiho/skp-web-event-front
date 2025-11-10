<script setup>
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  contentId: String,
});

const emit = defineEmits(['content-init']);

const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();
const navigateToLocation = () => {
  if (props.contentId === '888' || props.contentId === '999') {
    router.push({
      name: 'Home',
    });
    return;
  }

  const prevUrl = localStorage.getItem('prevUrl');

  if (prevUrl === 'qr') {
    router.push({
      name: 'Home',
      query: { finishId: props.contentId },
    });
  } else {
    router.push({
      name: 'Chat',
      query: { finishId: props.contentId },
    });
  }
};

const restart = () => {
  emit('content-init');
  const iframe = document.querySelector('.ar-scene');
  iframe.contentWindow.postMessage({ action: 'delete' }, '*');
};
</script>

<template>
  <div class="overlay">
    <div class="bottom-bar body-14px">
      <p v-if="isKorean">컨텐츠를 다시 시작하려면 다시 시작을</p>
      <p v-else>Tap Restart to start over.</p>
      <p v-if="isKorean">컨텐츠를 종료하려면 완료를 누르세요.</p>
      <p v-else>Tap Done to exit the content</p>
      <div class="button-group">
        <button class="button button-one" @click="restart">{{ isKorean ? '다시 시작' : 'Restart' }}</button>
        <button class="button button-two" @click="navigateToLocation">{{ isKorean ? '완료' : 'Done' }}</button>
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
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: black;
  z-index: 1000;
  padding-bottom: 16px;
  box-sizing: border-box;
  border-radius: 4px 4px 0 0;
}

.bottom-bar {
  width: 100%;
  text-align: center;
  padding: calc(3 * var(--vh)) 20px 20px 20px;
  box-sizing: border-box;
  position: absolute;
  bottom: 0;
}

.bottom-bar p {
  color: black;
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
  border-radius: 4px;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: -0.5px;
  white-space: nowrap;
}

.button-one {
  background-color: var(--color-gray-10);
  color: var(--color-black);
  border: 1px solid var(--color-gray-20);
}

.button-two {
  background-color: var(--color-black);
  color: var(--color-white);
}
</style>
