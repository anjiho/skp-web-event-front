<script setup>
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';

import { useDistanceStore } from '../../app/store/useDistanceStore';
import { useContentStore } from '../../app/store/useContentStore';

import Button from '../../shared/components/Button.vue';
import DirectionIcon from '../../shared/icons/paju/DirectionIcon.vue';
import FlagIcon from '../../shared/icons/FlagIcon.vue';

const router = useRouter();
const route = useRoute();
const distansStore = useDistanceStore();
const contentStore = useContentStore();

const { distanceRef, thetaRef, isNearby } = storeToRefs(distansStore);

const handleStartClick = () => {
  const isDocent = contentStore.selectedContentRef.contentType === 1;
  if (isDocent) {
    router.push(`/docent/${contentStore.selectedContentRef.id}`);
  } else {
    router.push(`/game/${contentStore.selectedContentRef.path}`);
  }
};

const handleCloseClick = () => {
  if (route.name !== 'Map') {
    router.go(-1);
    contentStore.clearSelectedContent();
  } else {
    contentStore.clearSelectedContent();
  }
};
</script>
<template>
  <article class="header-navigation">
    <p v-show="!distanceRef">거리를 불러오고 있습니다.</p>

    <div v-show="distanceRef" class="direction-container">
      <FlagIcon v-if="isNearby" />
      <DirectionIcon v-if="!isNearby" :theta="thetaRef" />
    </div>

    <div v-show="distanceRef">
      <p class="place-title text-xs">{{ contentStore.selectedContentRef.title }}</p>
      <p v-if="contentStore.selectedContentRef.location" class="place-title text-xs">
        {{ contentStore.selectedContentRef.location }}
      </p>
      <p class="text-2xl text-bold">{{ distanceRef }}m</p>
    </div>

    <div class="empty-box" />
    <Button
      v-if="distanceRef && isNearby"
      @click="handleStartClick"
      class="xs sub button"
      label="시작하기"
      label-size="text-bold"
    />
    <Button
      v-if="distanceRef && !isNearby"
      @click="handleCloseClick"
      class="xs sub button"
      label="안내 종료"
      label-size="text-bold"
    />
  </article>
</template>
<style scoped>
.header-navigation {
  width: 80%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 32px;
  border: 1px solid var(--color-gray-10);
  background: rgba(254, 254, 254, 0.85);
  border-radius: 32px;
}

.direction-container {
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--color-primary-900);
}

.direction-text {
  margin-top: 8px;
  text-align: center;
  font-size: 14px;
  font-weight: bold;
}
.empty-box {
  flex-grow: 1;
}
</style>
