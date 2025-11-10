<script setup>
import { useRouter } from 'vue-router';
import JoinButton from '../../components/intro/JoinButton.vue';
import SsGcaLogo from '../../components/intro/SsGcaLogo.vue';

const router = useRouter();

const handleStartClick = () => {
  router.push({
    name: 'Story',
    params: {
      step: 1,
    },
  });
};
</script>
<template>
  <section>
    <div class="guide-container">
      <p class="guide danjung-font">
        Peace Pin Tree AR는 특정 장소에서 나만의 숏폼 콘텐츠를 제작하고 공유하는 몰입형 AR 서비스입니다.
      </p>

      <div class="bar" />
      <p class="guide2 pre-font">
        Peace Pin Tree AR is an immersive AR service where you can create and share your own short-form content at
        specific locations.
      </p>
    </div>
    <JoinButton color="red" label="시작하기" @click="handleStartClick" class="start-button danjung-font" />
    <SsGcaLogo class="ss-gca-logo" />
    <img class="main-background" src="https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/main_bg.png" alt="main-background" />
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
  color: #0A4524;
  font-weight: 400;
  font-size: 15px;
  font-style: normal;
  line-height: 24px;
  letter-spacing: -0.3px;
}

.guide2 {
  width: 100%;
  text-align: left;
  color: #0A4524;
  font-weight: 600;
  font-size: 12px;
  font-style: normal;
  line-height: 17px;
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
  border: 0.5px solid #000000;
}

.ss-gca-logo {
  position: absolute;
  top: 87%;
  left: 48%;
  transform: translate(-50%, -50%);
}
</style>
