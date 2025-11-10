<script setup>
import { defineProps, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from '../../../shared/components/Button.vue';
import End from '../../../shared/icons/game/bell/end.vue';
import { useGameStore } from '../../../app/store/useGameStore';
import { storeToRefs } from 'pinia';

const route = useRoute();
const router = useRouter();

const userScore = ref(route.query.score || '');
const { addGameToCompleted } = useGameStore();
const { bellScore } = storeToRefs(useGameStore());
const props = defineProps({
  isKorean: {
    type: Boolean,
    required: true,
  },
});

bellScore.value = userScore.value;

function restart() {
  router.push({ name: 'Bell', params: { id: '1' } });
}

function finish() {
  let contentClearArray = localStorage.getItem('contentClearArray');

  if (contentClearArray) {
    contentClearArray = JSON.parse(contentClearArray);
  } else {
    contentClearArray = [];
  }

  if (contentClearArray.length < 4 && !contentClearArray.includes('bell')) {
    contentClearArray.push('bell');
    localStorage.setItem('contentClearArray', JSON.stringify(contentClearArray));
  }
  addGameToCompleted({ id: 2 });

  router.push({ name: 'MainChat', query: { completeId: 2 } });
}
</script>

<template>
  <div class="overlay">
    <div class="score-board game-text">
      <div class="score-text">
        <span class="normal-40px fix-stroke">{{ userScore }}</span>
      </div>
      <div class="combo-text normal-40px fix-stroke">COMBO</div>
    </div>
    <div class="centered-image">
      <End />
    </div>
    <p v-if="isKorean" class="description text-sm">
      완벽한 성공이에요!<br />
      덕분에 평화의 종소리가 널리 퍼졌어요.
    </p>
    <p v-else class="description text-sm">
      Perfect success!<br />
      Thanks to you, the sound of peace has spread far and wide.
    </p>
    <div class="button-container">
      <Button
        class="white md"
        label-size="text-semi-bold"
        @click="restart"
        :label="props.isKorean ? '다시 시작' : 'Restart'"
      />
      <Button class="main md" label-size="text-semi-bold" @click="finish" :label="props.isKorean ? '완료' : 'Done'" />
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: calc(var(--vh) * 100);
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 100;
  padding-bottom: 16px;
  box-sizing: border-box;
  border-radius: 24px 24px 0 0;
}

.score-board {
  position: absolute;
  top: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
}

.score-text {
  display: flex;
  gap: 20px;
}

.centered-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
}

.description {
  text-align: center;
  position: absolute;
  bottom: 150px;
}

.button-container {
  display: flex;
  gap: 10px;
  position: absolute;
  bottom: 20px;
}
</style>
