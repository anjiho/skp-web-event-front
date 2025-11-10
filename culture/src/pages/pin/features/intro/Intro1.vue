<script setup>
import { nextTick, onBeforeUnmount, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import getImage from '../../app/constants/getImage';
import SkLogo from '../../components/intro/SkLogo.vue';
import MainTitle from '../../components/intro/MainTitle.vue';
import PinWithBear from '../../components/intro/PinWithBear.vue';
import CultureLogo from '../../components/intro/CultureLogo.vue';
import { delay } from '../../lib/delay';

const controller = new AbortController();
const router = useRouter();
const handleNextStep = () => {
  router.push({
    name: 'Intro',
    params: {
      step: 2,
    },
  });
};

onMounted(async () => {
  await nextTick();
  try {
    await delay(3000, controller);
    handleNextStep();
  } catch (error) {
    console.error('타이머가 중단되었습니다:', error.message);
  }
});

onBeforeUnmount(() => {
  controller.abort();
});
</script>
<template>
  <section @click="handleNextStep" class="intro-page scroll">
    <img class="main-background" :src="getImage.INTRO_BG" alt="main-background" />
    <SkLogo class="logo-image-container x-center" />

    <MainTitle class="title x-center" />
    <PinWithBear class="x-center pin-image" />
    <CultureLogo class="culture-logo x-center" />
  </section>
</template>

<style scoped>
.intro-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow-y: scroll;
  touch-action: none;
}

.title {
  width: 340px;
  top: 17vh;
}

.logo-image-container {
  display: flex;
  top: 8vh;
  width: 30vh;
  height: 5vh;
  gap: 20px;
  align-items: center;
  justify-content: center;
}

.pin-image {
  width: 50vh;
  overflow-x: hidden;
  top: 37vh;
}

.date-text {
  width: 100%;
  top: 595px;
  color: white;
}

.event-information {
  position: relative;
  bottom: -10px;
  left: 0;
  background-color: #006241;
}

.footer {
  width: 100%;
  background-color: rgb(246, 246, 246);
  position: relative;
  bottom: -5px;
  left: 0;
}

.main-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.culture-logo {
  position: absolute;
  bottom: 30px;
  z-index: 1;
}

.step-2 {
  width: 100%;
  height: 100%;
  z-index: 1;
}

.guide-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 225px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 15px;
}

.guide {
  width: 100%;
  text-align: left;
  color: #ffffff;
  font-weight: 300;
  font-size: 13px;
}

.start-button {
  width: 225px;
  height: 58px;
  position: absolute;
  top: 73%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 29px;
}

.copy-text {
  position: absolute;
  top: 95%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #ffffff;
  font-size: 10px;
}

.bar {
  width: 98%;
  height: 0px;
  border: 0.5px solid #ffffff;
}

.ss-gca-logo {
  position: absolute;
  top: 87%;
  left: 48%;
  transform: translate(-50%, -50%);
}
</style>
