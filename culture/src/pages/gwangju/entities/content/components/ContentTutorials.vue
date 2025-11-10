<script setup>
import { onMounted, defineProps, defineEmits } from 'vue';
import { useRouter } from 'vue-router';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

const props = defineProps({
  contentId: String,
});

const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();
const emit = defineEmits(['start-guide']);

const navigateToLocation = () => {
  router.push({
    name: 'Map',
    params: { id: props.contentId },
  });
};

const startGuide = () => {
  emit('start-guide');
};

onMounted(() => {
  if (window.history.state.back !== '/content-chat') {
    document.querySelector('.button-one').style.display = 'none';
  }
});
</script>

<template>
  <div class="overlay">
    <div class="bottom-bar">
      <div class="corner top-left">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M12 0H0V12H6.00163V5.99836H12V0Z" fill="#0088FF" />
        </svg>
      </div>
      <div class="corner top-right">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M0 0H12V12H5.99837V5.99836H0V0Z" fill="#0088FF" />
        </svg>
      </div>
      <div class="corner bottom-left">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M12 12H0V0H6.00163V6.00164H12V12Z" fill="#0088FF" />
        </svg>
      </div>
      <div class="corner bottom-right">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M0 12H12V0H5.99837V6.00164H0V12Z" fill="#0088FF" />
        </svg>
      </div>
      <p v-if="isKorean">아래 시작하기를 누르고 원하는 곳의 바닥을 터치해서</p>
      <p v-else>Tap start and touch the floor where desired.</p>
      <p v-if="isKorean">도슨트 가이드를 배치하면 안내가 시작됩니다.</p>
      <p v-else>If you place the docent guide, the guidance will start.</p>
      <div class="button-group">
        <button class="button button-one" @click="navigateToLocation">
          {{ isKorean ? '위치보기' : 'View Location' }}
        </button>
        <button class="button button-two" @click="startGuide">{{ isKorean ? '시작하기' : 'Start' }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(var(--vh) * 100);
  background-color: rgba(16, 24, 25, 0);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  z-index: 1000;
  padding-bottom: 16px;
  box-sizing: border-box;
}

.bottom-bar {
  background-color: white;
  width: 100%;
  text-align: center;
  padding: 30px;
  box-sizing: border-box;
  position: absolute;
  bottom: 0;
}

.bottom-bar p {
  color: var(--black, #10181f);
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.5px;
  margin: 0;
}

.button-group {
  margin-top: 24px;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.button {
  height: calc(var(--vh) * 8);
  width: 46%;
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
  border: 1px solid var(--gray-030, #cccccd);
  background: rgba(16, 24, 31, 0);
  color: var(--black, #10181f);
}

.button-two {
  border: none;
  background: var(--black, #10181f);
  color: var(--white, #ffffff);
}

.top-left {
  position: absolute;
  top: 16px;
  left: 16px;
}

.top-right {
  position: absolute;
  top: 14px;
  right: 16px;
}

.bottom-left {
  position: absolute;
  bottom: 14px;
  left: 16px;
}

.bottom-right {
  position: absolute;
  bottom: 14px;
  right: 16px;
}
</style>
