<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';

import { useContentStore } from '../../app/store/useContentStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';

import Image from '../../shared/components/Image.vue';
import ImageOverlay from '../../shared/components/ImageOverlay.vue';
import EmojiButton from '../../shared/components/EmojiButton.vue';
import { useMainContentStore } from '../../app/store/useMainContentStore';
import { useGameStore } from '../../app/store/useGameStore';
import CheckRoundedIcon from '../../shared/icons/CheckRoundedIcon.vue';
const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();

const props = defineProps({
  content: Object,
  type: String,
});

const { complateMainContentListRef } = useMainContentStore();
const { complateGameContentListRef } = useGameStore();

const currentRouterName = router.currentRoute.value.name;
const isMain = props.content.contentType === 1;

const getIsComplate = () => {
  if (isMain) {
    return complateMainContentListRef.includes(props.content.id);
  } else {
    return complateGameContentListRef.includes(props.content.id);
  }
};

const isComplate = getIsComplate();
const isImageOverlay = ref(false);

const { setSelectedContent } = useContentStore();
const handleLocationClick = () => {
  if (currentRouterName === 'Home') {
    router.push({ path: '/content/home/map' });
  } else {
    router.push({ path: '/content/map' });
  }
  setSelectedContent({ content: props.content });
};

const handleDocentClick = () => {
  router.push({ path: `/docent/${props.content.id}` });
};

const handleGameClick = () => {
  router.push({ path: `/game/${props.content.path}` });
};
</script>
<template>
  <transition appear name="scale">
    <article
      v-if="props.content"
      class="content-card-container"
      :class="[content.contentType === 1 ? 'default-background' : 'game-background']"
    >
      <div class="content-card">
        <div class="card-image-container">
          <Image
            class="card-image"
            :src="
              props.content.image?.length !== 0
                ? props.content.image
                : 'https://cdn.hasselblad.com/hasselblad-com/6cb604081ef3086569319ddb5adcae66298a28c5_x1d-ii-sample-01-web.jpg?auto=format&q=97'
            "
            alt="content-card-image"
          />
          <!-- <Image
            v-if="props.content?.text"
            class="card-text-image"
            :src="props.content.text"
            alt="content-card-image"
          /> -->
        </div>
        <div class="content-text-container">
          <p class="content-title-main text-lg text-semi-bold scroll">
            {{ isKorean ? props.content.title : props.content.enTitle }}
          </p>
        </div>
      </div>
      <div class="content-button-container">
        <EmojiButton
          type="main"
          :label="isKorean ? '위치 안내' : 'Directions'"
          :click="handleLocationClick"
          :emoji="'🗺️'"
        />
        <EmojiButton
          v-if="content.contentType === 1"
          type="main"
          :label="isKorean ? '도슨트 듣기' : 'Play Docent'"
          :click="handleDocentClick"
          :emoji="'🎧'"
        />
        <EmojiButton
          v-if="content.contentType === 2"
          type="main"
          :label="isKorean ? '게임 시작' : 'Play Game'"
          :click="handleGameClick"
          :emoji="'🎲'"
        />
      </div>
      <transition name="fade">
        <ImageOverlay v-if="isImageOverlay" :imageList="[props.content.image]" :clickImageIndex="3" />
      </transition>

      <CheckRoundedIcon v-show="isComplate" class="check-icon" />
    </article>
  </transition>
</template>
<style scoped>
.content-card-container {
  position: relative;
  width: 100%;
  height: 160px;
  border-radius: 12px;
  background-color: var(--color-white);
}

.content-card {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
  touch-action: pan-y;
}

.card-image-container {
  position: relative;
  height: 160px;
  width: 100%;
  padding: 2px 0;
  border-radius: 3.5px;
}

.card-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.content-text-container {
  position: absolute;
  left: 16px;
  top: 16px;
  color: var(--color-white);
  z-index: 1;
}

.content-button-container {
  position: absolute;
  left: 0;
  bottom: 0px;
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
  z-index: 2;
  padding: 0 16px;
}
.content-button {
  min-width: max-content;
}
.card-text-image {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 1;
  width: 146px;
}

.default-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(to top, rgba(58, 58, 58, 0.1), rgba(58, 58, 58, 0.4));
  z-index: 1;
}
.game-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(58, 58, 58, 0.8) 0%, rgba(58, 58, 58, 0) 50%);
  z-index: 1;
}
.complate-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(to top, rgba(58, 58, 58, 0.5), rgba(58, 58, 58, 0.9));
  z-index: 1;
}
.check-icon {
  position: absolute;
  right: 12px;
  top: 12px;
  width: 28px;
  height: 28px;
  z-index: 999;
}
</style>
