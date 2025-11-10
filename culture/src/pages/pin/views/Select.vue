<script setup>
import { useRouter } from 'vue-router';
import src from '../app/constants/getImage';
import JoinButton from '../components/intro/JoinButton.vue';
const router = useRouter();

const handleMainClick = () => {
  router.push({
    name: 'EventInfo',
  });
};
const handleSubClick = () => {
  router.push({
    name: 'Sub',
  });
};
</script>
<template>
  <main class="select-page">
    <img class="background" :src="src.INTRO_BG_2" alt="background" />
    <div class="button-container">
      <JoinButton
        label="평화누리에 있어요."
        class="button"
        @click="handleMainClick"
        color="white-blue"
        labelFont="danjung-font"
      />
      <JoinButton
        label="저 멀리에 있어요."
        class="button"
        @click="handleSubClick"
        color="white-blue"
        labelFont="danjung-font"
      />
    </div>
    <p class="copy-text">Create by <span class="bold-text">Colture Connection</span></p>
  </main>
</template>
<style scoped>
.select-page {
  position: relative;
  width: 100vw;
  height: 100vh;
}
.background {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
}
.button-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  left: 50%;
  top: 63%;
  transform: translate(-50%, -50%);
  z-index: 1;
}
.button {
  width: 244px;
  height: 102px;
  font-size: 20px;
}
.copy-text {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 30px;
  color: #ffffff;
  font-size: 10px;
}
</style>
