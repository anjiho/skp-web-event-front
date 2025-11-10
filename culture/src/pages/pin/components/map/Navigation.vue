<script setup>
import { storeToRefs } from 'pinia';

import Button from '../atom/Button.vue';
import DirectionIcon from '../atom/DirectionIcon.vue';
import FlagIcon from '../atom/FlagIcon.vue';
import { useDistanceStore } from '../../app/store/useDistanceStore';
import { useRouter } from 'vue-router';
import MainLoading from '../share/MainLoading.vue';

const distansStore = useDistanceStore();

const { distanceRef, thetaRef, isNearby } = storeToRefs(distansStore);
const router = useRouter();
const handleStartClick = () => {
  router.push({
    name: 'Pin',
  });
};

const handleCloseClick = () => {
  alert('50미터 이내에서 실행할수 있습니다.');
};
</script>
<template>
  <div>
    <MainLoading v-show="!distanceRef" />
    <article class="header-navigation">
      <p v-show="!distanceRef">거리를 불러오고 있습니다.</p>

      <div v-show="distanceRef" class="direction-container">
        <FlagIcon v-if="isNearby" />
        <DirectionIcon v-if="!isNearby" :theta="thetaRef" />
      </div>

      <div v-show="distanceRef">
        <p class="bold-18px">{{ distanceRef }} M</p>
      </div>
    </article>

    <Button v-if="distanceRef && isNearby" @click="handleStartClick" class="md bold-14px button active" label="시작하기" />
    <Button v-if="distanceRef && !isNearby" @click="handleCloseClick" class="md bold-14px button unable" label="시작하기" />
  </div>
</template>
<style scoped>
.header-navigation {
  position: fixed;
  top: 30px;
  left: 50%;
  padding: 16px 30px 16px 16px;
  min-width: max-content;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 32px;
  border: 1px solid var(--color-gray-10);
  background: rgba(254, 254, 254, 0.85);
  border-radius: 32px;
  z-index: 1;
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

.button {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  z-index: 1;
}

.unable {
  background-color: lightgray;
}

.active {
  background-color: var(--color-red);
}
</style>
