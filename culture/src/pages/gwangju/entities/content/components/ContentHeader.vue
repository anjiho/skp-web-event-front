<script setup>
import Button from '../../../shared/components/Button.vue';
import CloseIcon from '../../../shared/icons/CloseIcon.vue';
import SpeakerButton from './SpeakerButton.vue';
import { defineProps, ref } from 'vue';
import { useRouter } from 'vue-router';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../../app/store/useLanguageStore';

const router = useRouter();
const { isKorean } = storeToRefs(useLanguageStore());

const props = defineProps({
  title: String,
  contentId: String,
});

const isModal = ref(false);

const navigateToRoute = () => {
  const prevUrl = localStorage.getItem('prevUrl');
  if (prevUrl === 'qr') {
    router.push({
      name: 'Home',
      query: { contentId: props.contentId },
    });
  } else {
    window.location.href = prevUrl;
  }
};

const openModal = () => {
  isModal.value = true;
};

defineExpose({
  openModal,
});

const closeModal = () => {
  isModal.value = false;
};
</script>

<template>
  <header class="content-header title-16px">
    <Button class="content-header-button button" :icon="CloseIcon" :icon-size="'icon-lg'" @click="openModal" />
    <div class="content-header-title-container">
      <p class="content-header-title">{{ props.title }}</p>
    </div>
    <SpeakerButton class="content-header-button" />
  </header>
  <div v-if="isModal" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-texts">
        <p v-if="isKorean" class="modal-text">도슨트를 완료하지 못했어요.</p>
        <p v-else class="modal-text">The docent has not been completed.</p>
        <p v-if="isKorean" class="modal-text">도슨트를 중단하시겠습니까?</p>
        <p v-else class="modal-text">Would you like to discontinue?</p>
      </div>
      <div class="modal-buttons">
        <Button
          class="md chip-light-gray button modal-button"
          @click="navigateToRoute"
          :label="isKorean ? '종료' : 'Quit'"
        />
        <Button class="md black button modal-button" @click="closeModal" :label="isKorean ? '계속 듣기' : 'Continue'" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.content-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: black;
  background-color: white;
  z-index: 1000;
}

.content-header-title-container {
  color: black;
  flex: 1;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
}

.content-header-title {
  white-space: nowrap;
  display: inline-block;
  padding-right: 100%;
  animation: marquee 15s linear infinite;
}

@keyframes marquee {
  0% {
    transform: translateX(70%);
  }

  100% {
    transform: translateX(-70%);
  }
}

.content-header-button {
  padding: 12px;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
}

.modal-content {
  position: relative;
  width: 344px;
  height: 156px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: var(--color-white);
  color: var(--color-gray-50);
  border-radius: 4px;
  border: 1px solid var(--color-gray-20);
}

.modal-texts {
  height: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 8px;
  gap: 1px;
}

.modal-buttons {
  width: 100%;
  height: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
</style>
