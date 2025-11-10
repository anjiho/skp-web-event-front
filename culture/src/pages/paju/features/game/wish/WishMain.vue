<script setup>
import { defineProps, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BackIcon from '../../../shared/icons/BackIcon.vue';
import Button from '../../../shared/components/Button.vue';

const router = useRouter();

const props = defineProps({
  isKorean: {
    type: Boolean,
    required: true,
  },
});

const userInput = ref('');
const placeholderText = ref('');

const placeholders = [
  '어릴 때 자주 갔던 전통찻집이야. \n주인 아주머니랑 빨간 의자가 생각나.',
  '애들이랑 종이접기 하고 놀던 초등학교 교실의 모습이야.',
  '할아버지가 살아계실 때 대가족이 다같이 놀러갔던 바다 여행이야.',
];

const EnglishPlaceholders = [
  'It\'s a traditional tea house I used to visit often when I was young. \nI remember the owner lady and the red chairs.',
  'It\'s the elementary school classroom where I used to play with my friends and fold paper cranes.',
  'It\'s the family trip to the beach when my grandfather was still alive.',
];

onMounted(() => {
  const randomIndex = Math.floor(Math.random() * placeholders.length);
  if (props.isKorean) {
    placeholderText.value = placeholders[randomIndex];
  } else {
    placeholderText.value = EnglishPlaceholders[randomIndex];
  }
});

function goBack() {
  router.push({ name: 'Wish', params: { id: '1' } });
}

function generateImage() {
  if (userInput.value.trim() === '') {
    alert('이미지를 생성하기 위해 내용을 입력해주세요.');
  } else {
    router.push({
      name: 'Wish',
      params: { id: '3' },
      query: { input: userInput.value },
    });
  }
}
</script>

<template>
  <div class="overlay">
    <div>
      <h1 class="title dnf-font bold-28px fix-stroke">
        {{ props.isKorean ? '내가 그리운 것은...' : 'What I miss is...' }}
      </h1>
      <textarea class="input-box neo-font normal-14px" v-model="userInput" :placeholder="placeholderText"></textarea>
    </div>
    <div class="bottom-bar">
      <Button @click="goBack" :icon="BackIcon" class="back-button button" />
      <Button v-if="isKorean" @click="generateImage" label="이미지 생성" class="main md button" />
      <Button v-else @click="generateImage" label="Generate Image" class="main md button" />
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
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 100;
}

.title {
  margin: 80px 0 0 10px;
  color: var(--color-white);
  -webkit-text-stroke: 3px var(--color-dark-30);
}

.input-box {
  width: 320px;
  height: calc(23 * var(--vh));
  margin-top: 20px;
  padding: 15px;
  box-sizing: border-box;
  border-radius: 12px;
  background-color: var(--color-light-20);
}

.bottom-bar {
  position: absolute;
  bottom: 0px;
  width: 100%;
  height: 78px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(18, 18, 18, 0.5);
}

.back-button {
  position: absolute;
  width: 38px;
  height: 38px;
  left: 10px;
  background-color: var(--color-dark-40);
  border-radius: 50%;
}
</style>
