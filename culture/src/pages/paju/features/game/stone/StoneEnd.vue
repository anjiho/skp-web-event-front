<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import { useGameStore } from '../../../app/store/useGameStore';
import Button from '../../../shared/components/Button.vue';

const { isKorean } = useLanguageStore();
const router = useRouter();
const CDN = 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME';
const STONE_MAIN = `${CDN}/STONE_MAIN.webp`;
const STONE_SUB_1 = `${CDN}/STONE_SUB_1.webp`;
const STONE_SUB_2 = `${CDN}/STONE_SUB_2.webp`;
const STONE_SUB_3 = `${CDN}/STONE_SUB_3.webp`;
const STONE_SUB_4 = `${CDN}/STONE_SUB_4.webp`;

const { stoneScore, addGameToCompleted } = useGameStore();

const handleReplayClick = () => {
  router.push({
    name: 'Stone',
    params: { id: 1 },
  });
};
const handleComplateClick = () => {
  let contentClearArray = localStorage.getItem('contentClearArray');

  if (contentClearArray) {
    contentClearArray = JSON.parse(contentClearArray);
  } else {
    contentClearArray = [];
  }

  if (contentClearArray.length < 4 && !contentClearArray.includes('stone')) {
    contentClearArray.push('stone');
    localStorage.setItem('contentClearArray', JSON.stringify(contentClearArray));
  }

  addGameToCompleted({ id: 4 });
  router.push({
    name: 'MainChat',
    query: {
      completeId: 4,
    },
  });
};

const getStoneScore = computed(() => {
  const stones = [];
  for (let i = 0; i < stoneScore; i++) {
    stones.push({ img: [STONE_SUB_1, STONE_SUB_2, STONE_SUB_3, STONE_SUB_4][i % 4] });
  }
  return stones;
});
</script>

<template>
  <div class="overlay">
    <div class="image-container">
      <p class="score combo-text normal-40px fix-stroke game-text">{{ stoneScore }}층 돌탑</p>
      <div class="stone-container">
        <img class="stone" :src="STONE_MAIN" alt="" />
        <img v-for="(stone, index) in getStoneScore" :key="index" class="stone" :src="stone.img" alt="" />
      </div>
      <p class="description text-sm">
        {{
          isKorean
            ? `차근차근 쌓은 돌처럼
        차근차근 소원이 이루어질거에요.`
            : `Just like the stones you've stacked,
        your wishes will come true one by one.`
        }}
      </p>
    </div>
    <div class="button-container">
      <Button
        class="white md"
        label-size="text-semi-bold"
        @click="handleReplayClick"
        :label="isKorean ? '다시 시작' : 'Restart'"
      />
      <Button
        class="main md"
        label-size="text-semi-bold"
        @click="handleComplateClick"
        :label="isKorean ? '완료' : 'Done'"
      />
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.image-container {
  position: relative;
  top: 20%;
  width: 50vw;
  height: 50vw;
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 50px;
}

.stone-container {
  position: relative;
  width: 250px;
  min-height: 250px;
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
}

.stone-container .stone {
  position: absolute;
}

.stone-container .stone:nth-child(1) {
  width: 100px;
  bottom: 0;
}

.stone-container .stone:nth-child(2) {
  width: 80px;
  bottom: 70px;
}

.stone-container .stone:nth-child(3) {
  width: 70px;
  bottom: 130px;
}

.stone-container .stone:nth-child(4) {
  width: 50px;
  bottom: 180px;
}

.stone-container .stone:nth-child(5) {
  width: 30px;
  bottom: 220px;
}

.stone-container .stone:nth-child(6) {
  width: 20px;
  bottom: 240px;
}

.description {
  text-align: center;
  width: 100vw;
}

.button-container {
  position: fixed;
  bottom: 20px;
  display: flex;
  gap: 10px;
}

.score {
  text-align: center;
}
</style>
