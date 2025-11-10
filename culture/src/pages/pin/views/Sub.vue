<script setup>
import { useRouter } from 'vue-router';
import src from '../app/constants/getImage';
import JoinButton from '../components/intro/JoinButton.vue';

const router = useRouter();

const handleNuriClick = () => {
  router.push({
    name: 'Bear',
  });
};

const handleWishClick = () => {
  router.push({
    name: 'Anywhere',
  });
};
</script>

<template>
  <main class="sub-page">
    <p class="title danjung-font">
      {{
        `평화누리 체험 후 언제든지 여러분의 일상 속에서
      누리곰에게 소망 나누기를 체험해보세요!`
      }}
    </p>
    <div class="button-container">
      <JoinButton @click="handleNuriClick" class="start-button" label="Anywhere: 누리곰" :labelFont="'danjung-font'"
        :subLabel="`일상 속에서 우리를 만나러 온\n누리곰을 찾아보세요.`" color="white-blue" />
      <JoinButton @click="handleWishClick" class="start-button" label="Anywhere: 소망" :labelFont="'danjung-font'"
        :subLabel="`어디서든 하늘을 향해\n누리곰을 바라봐요.`" color="white-blue" />
    </div>
    <img class="sub-background" :src="src.SUB_BACKGROUND" alt="sub-background" />
  </main>
</template>
<style scoped>
.sub-page {
  position: relative;
  width: 100vw;
  height: 100vh;
}

.sub-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.title {
  position: absolute;
  top: 17%;
  left: 50%;
  width: 100%;
  transform: translate(-50%, -50%);
  z-index: 1;
  color: #2e448e;
  font-size: 15px;
}

.button-container {
  position: relative;
  top: 60%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  gap: 30px;
  z-index: 1;
}

.start-button {
  width: 302px;
  height: 117px;
  font-size: 26px;
}
</style>
