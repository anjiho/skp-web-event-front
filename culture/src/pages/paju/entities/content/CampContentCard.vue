<script setup>
import { defineProps, ref, computed } from 'vue';
import { storeToRefs } from 'pinia';

import { useChatStore } from '../../app/store/useChatStore';
import { useCampContentStore } from '../../app/store/useCampContentStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import Image from '../../shared/components/Image.vue';
import EmojiButton from '../../shared/components/EmojiButton.vue';

const { isKorean } = storeToRefs(useLanguageStore());

const props = defineProps({
  id: String,
  content: Object,
  isPrev: Boolean,
});
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const { createChat, scrollToBottomByChatList } = useChatStore();

const { getCampContentById } = useCampContentStore();
const cardContainerElementRef = ref(null);
const isLocation = ref(false);
const isLocationButton = props.content.locationImage;

const docentCharacter = ref(localStorage.getItem('docentCharacter') || 'bear');
const docentKoreaName = computed(() => {
  return docentCharacter.value === 'bear' ? '누리곰' : '달수';
});

const docentEnglishName = computed(() => {
  return docentCharacter.value === 'bear' ? 'Nurigom' : 'Dalsu';
});

const charRiciver = { ko: docentKoreaName, en: docentEnglishName };

const handleDocentClick = async () => {
  const ko = props.content.docent.ko
    .match(/[^.]+[.]?/g)
    .filter((sentence) => sentence.trim() !== '')
    .map((sentence) => sentence.replaceAll('\n', '').trim());
  const en = props.content.docent.en
    .match(/[^.]+[.]?/g)
    .filter((sentence) => sentence.trim() !== '')
    .map((sentence) => sentence.replaceAll('\n', '').trim());

  const reciveMessage = { ko, en };

  createChat({
    chatType: 0,
    sendMessage: { ko: `작품 설명 듣기`, en: `Artwork Info` },
    reciveMessage,
    reciver: charRiciver,
    content: props.content,
    contentId: props.content.id,
  });
  await delay(10);

  scrollToBottomByChatList({ isSmooth: true });
};

const handleNextContentClick = async () => {
  const nextContent = getCampContentById({ id: +props.content.id + 1 });

  if (nextContent) {
    createChat({
      chatType: 1,
      sendMessage: { ko: `다음 작품 보기`, en: `Next Piece` },
      reciver: charRiciver,
      content: nextContent,
    });
  } else {
    createChat({
      chatType: 1,
      sendMessage: { ko: `다음 작품 보기`, en: `Next Piece` },
      reciver: charRiciver,
      reciveMessage: {
        ko: [
          `작품을 모두 관람했어요.
        다음 작품이 없습니다.`,
        ],
        en: [
          `All artworks have been viewed.
        There are no more works.`,
        ],
      },
    });
  }

  await delay(300);
  scrollToBottomByChatList({ isSmooth: true });
};

const handlePictureClick = async () => {
  if (props.content.image.length === 0) {
    createChat({
      chatType: 2,
      sendMessage: { ko: `작품 사진 보기`, en: `View Photo` },
      reciveMessage: {
        ko: [`죄송합니다. ${props.content.title.ko} 작품은 준비된 사진이 없어요.`],
        en: [`Sorry, No Photo Avalilable for ${props.content.title.en}.`],
      },
      reciver: charRiciver,
      content: props.content,
    });
  } else {
    createChat({
      chatType: 2,
      sendMessage: { ko: `작품 사진 보기`, en: `View Photo` },
      imageList: props.content.image,
      reciveMessage: {
        ko: [`${props.content.title.ko} 작품사진을 보여드릴게요.`],
        en: [`Here's the photo of ${props.content.title.en}.`],
      },
      reciver: charRiciver,
      content: props.content,
    });
  }
  await delay(100);
  scrollToBottomByChatList({ isSmooth: true });
};

const toggleLocation = () => {
  isLocation.value = !isLocation.value;
};
</script>
<template>
  <div ref="cardContainerElementRef" class="container">
    <img
      class="content-image"
      :src="props.content.image[0] || 'https://cdn.woorinews.co.kr/news/photo/202312/46193_48867_3648.jpg'"
      alt="camp-content-image"
    />
    <p class="content-title normal-14px" :class="[isLocationButton ? 'is-location' : 'default']">
      {{ isKorean ? props.content.title.ko : props.content.title.en }}
    </p>
    <div class="button-container">
      <EmojiButton
        type="camp"
        :label="isKorean ? '작품 설명 듣기' : 'Artwork Info'"
        :emoji="'🎧'"
        :click="handleDocentClick"
      />
      <EmojiButton
        type="camp"
        :label="isKorean ? '작품 사진 보기' : 'View Photo'"
        :emoji="'🖼️'"
        :click="handlePictureClick"
      />
      <EmojiButton
        type="camp"
        :label="isKorean ? ' 다음 작품 보기' : 'Next Piece'"
        :emoji="'📍'"
        :click="handleNextContentClick"
      />
      <EmojiButton
        type="camp"
        v-if="props.content?.locationImage"
        :label="isKorean ? '위치 보기' : 'Map View'"
        :emoji="'➡️'"
        :click="toggleLocation"
      />
    </div>
  </div>
  <Transition name="fade">
    <div @click="toggleLocation" v-if="isLocation" class="location-image-container">
      <Image :src="props.content.locationImage" alt="location-image" />
    </div>
  </Transition>
</template>

<style scoped>
.container {
  position: relative;
  width: 248px;
  margin: 12px 16px;
  z-index: 1;
}

.content-image {
  width: 100%;
  height: 100px;
  border-radius: 12px 12px 0 0;
  object-fit: cover;
}

.content-title {
  position: absolute;
  padding: 0 10px;
  width: 80%;
  color: var(--color-white);
  text-overflow: ellipsis;
  overflow-x: hidden;
  text-wrap: nowrap;
  z-index: 1;
}
.is-location {
  bottom: 205px;
}
.default {
  bottom: 160px;
}

.button-container {
  width: 100%;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--color-white);
  gap: 6px;
  border-radius: 0 0 12px 12px;
}

.location-image-container {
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

.container::before {
  content: '';
  position: absolute;
  top: 0px;
  left: 0px;
  width: 248px;
  height: 100px;
  border-radius: 12px 12px 0 0;
  background: linear-gradient(to bottom, rgba(58, 58, 58, 0), rgba(58, 58, 58, 0.6));
  z-index: 1;
}
</style>
