<script setup>
import { ref, onMounted, watchEffect, watch, onBeforeUnmount, defineProps, defineEmits } from 'vue';
import { storeToRefs } from 'pinia';

import { useChatStore } from '../../app/store/useChatStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';

import ImageOverlay from '../../shared/components/ImageOverlay.vue';
import { useRoute } from 'vue-router';
import Button from '../../shared/components/Button.vue';
import SharedIcon from '../../shared/icons/SharedIcon.vue';

const { isKorean } = storeToRefs(useLanguageStore());
const { currentPlayChatIndexRef, currentPlayChatTypeRef, isGiftLoading, errorImageList } = storeToRefs(useChatStore());

const props = defineProps({
  reciveMessage: [String, Array],
  reciver: [Object, String],
  imageList: Array,
  isPrev: Boolean,
  chatId: Number,
  modelValue: Number,
});

const emit = defineEmits(['update:modelValue']);

const selectedImage = ref(null);
const selectedImageIndex = ref(0);
const isImageOverlay = ref(false);
const isPlay = ref(false);
const isPrev = ref(props.isPrev);
const currentRouteName = useRoute().name;

const showMessagesWithDelay = async () => {
  isPlay.value = true;
  let currentIndex;
  const messageListLength = props.reciveMessage.length;
  for (let i = 0; i < props.reciveMessage.length; i++) {
    if (isPrev.value) {
      if (currentPlayChatTypeRef.value === 0) break;
      if (currentPlayChatTypeRef.value === 1) break;
    }
    currentIndex = i;
    emit('update:modelValue', i);
    const message = props.reciveMessage[i];

    const messageLength = message.length;
    const baseDelay = 0;
    const perCharacterDelay = isKorean.value ? 141 : 75;
    const delay = baseDelay + messageLength * perCharacterDelay;
    if (messageListLength - 1 === currentIndex) isPlay.value = false;

    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  emit('update:modelValue', currentIndex);
};

watchEffect(() => {
  if (currentPlayChatIndexRef.value === props.chatId) isPrev.value = true;
});

const handleImageClick = ({ image, imageIndex }) => {
  isImageOverlay.value = true;
  selectedImage.value = image;
  selectedImageIndex.value = imageIndex;
};

const closeImageOverlay = () => {
  isImageOverlay.value = false;
  selectedImage.value = null;
};

const handlePopState = () => {
  if (isImageOverlay.value) {
    closeImageOverlay();
  } else {
    window.history.back();
  }
};

const handleImageError = (index) => {
  errorImageList.value.push(index);
};

const handleDownloadClick = (imageUrl) => {
  console.log(imageUrl);
  const a = document.createElement('a');
  a.href = imageUrl;
  a.download = 'image.png';
  a.click();
};

// const isImageExpired = (index) => imageErrors.value.has(index);

watch(isImageOverlay, (newVal) => {
  if (newVal) {
    window.history.pushState({ overlay: true }, '');
    window.addEventListener('popstate', handlePopState);
  } else {
    window.removeEventListener('popstate', handlePopState);
  }
});

onMounted(() => {
  if (isPrev.value) {
    emit('update:modelValue', props.reciveMessage.length);
  } else {
    showMessagesWithDelay();
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('popstate', handlePopState);
});
</script>

<template>
  <div class="guide-container">
    <p class="emphasis-text text-bold">{{ props.reciver }}</p>

    <div
      v-for="(message, index) of props.reciveMessage"
      v-show="index <= props.modelValue"
      class="container"
      :class="currentRouteName === 'MainChat' ? 'main-container' : 'camp-container'"
      :key="index"
    >
      <p class="guide-text">
        {{ message }}
      </p>
    </div>

    <div
      v-if="props.imageList && !errorImageList.includes(+props.chatId)"
      class="image-container"
      :class="[
        props.imageList.length === 1 ? 'image-container-one' : '',
        props.imageList.length > 1 && props.imageList.length % 2 === 0 ? 'image-container-even' : '',
        props.imageList.length > 1 && props.imageList.length % 2 === 1 ? 'image-container-odd' : '',
      ]"
    >
      <div v-for="(image, index) of props.imageList" :key="index" class="image-wrapper">
        <img
          @click="handleImageClick({ image, imageIndex: index })"
          @error="handleImageError(props.chatId)"
          class="content-image"
          :src="image"
          alt="이미지가 만료되었습니다."
        />
        <Button
          v-show="currentRouteName === 'MainChat'"
          class="button download-button"
          @click="handleDownloadClick(image)"
          :icon="SharedIcon"
          :icon-size="'icon-md'"
        />
      </div>
    </div>
    <div
      v-if="errorImageList.includes(+props.chatId) && currentRouteName === 'MainChat'"
      class="container"
      :class="currentRouteName === 'MainChat' ? 'main-container' : 'camp-container'"
    >
      <p v-if="isKorean" class="guide-text">이미지가 만료 되었습니다.</p>
      <p v-else class="guide-text">The image has expired.</p>
    </div>

    <ImageOverlay
      @click="closeImageOverlay"
      v-if="isImageOverlay"
      :imageList="props.imageList"
      :clickImageIndex="selectedImageIndex"
    />

    <div v-if="isPlay && !isPrev && !isGiftLoading" class="container">
      <div class="loading-dots">
        <span class="dot" />
        <span class="dot" />
        <span class="dot" />
      </div>
    </div>

    <div v-if="isGiftLoading && props.chatId === currentPlayChatIndexRef + 1" class="container">
      <div class="loading-dots">
        <span class="dot" />
        <span class="dot" />
        <span class="dot" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.guide-container {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  padding: 12px 16px 0 16px;
}

.emphasis-text {
  color: var(--color-primary-900);
  z-index: 1;
}

.guide-text {
  white-space: pre-line;
}

.container {
  max-width: fit-content;
  display: flex;
  flex-direction: column;
  gap: 8px;
  line-height: 24px;
  letter-spacing: -0.5px;
  color: var(--color-black);
  background-color: var(--color-white);
  border-radius: 0 16px 16px 16px;
  padding: 10px;
  z-index: 1;
}

.camp-container {
  width: 75%;
}

.main-container {
  width: 98%;
}

.image-container {
  position: relative;
  display: grid;
  column-gap: 8px;
  row-gap: 4px;
  width: 80%;
  z-index: 1;
}

.content-image {
  border-radius: 4px;
  z-index: 1;
}

.image-container-one {
  grid-template-columns: repeat(1, 1fr);
}

.image-container-even {
  grid-template-columns: repeat(2, 1fr);
}

.image-container-odd {
  grid-template-columns: repeat(3, 1fr);
}

.selected-image-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  background-color: rgba(0, 0, 0, 0.7);
}

.selected-image {
  width: 100%;
}

.loading-dots {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 7px 3px 7px;
}

.loading-dots .dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  background-color: #555;
  border-radius: 50%;
  opacity: 0.5;
  animation: dot-bounce 0.6s infinite alternate;
}

.loading-dots .dot:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dots .dot:nth-child(3) {
  animation-delay: 0.4s;
}

.download-button {
  position: absolute;
  border-radius: 50%;
  display: flex;
  right: -35px;
  bottom: 50%;
}
</style>
