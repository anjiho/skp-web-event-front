<script setup>
import { useRouter } from 'vue-router';
import EventInformation from '../components/intro/EventInformation.vue';
import Footer from '../components/intro/Footer.vue';
import JoinButton from '../components/intro/JoinButton.vue';
import StepOne from '../components/intro/StepOne.vue';
import StepThree from '../components/intro/StepThree.vue';
import StepTwo from '../components/intro/StepTwo.vue';
import StepZero from '../components/intro/StepZero.vue';
import Title from '../components/sub/Title.vue';

const router = useRouter();

const handleStartClick = () => {
  router.push({
    name: 'Main',
  });
};

const handleGardeningClick = () => {
  router.push({
    name: 'Garden',
  });
};

const handleWishingClick = () => {
  router.push({
    name: 'Sky',
  });
};
</script>
<template>
  <main class="sub-page scroll">
    <section class="event-information-section">
      <div class="info danjung-font">
        <p>'Peace Pin Tree AR'은 장소 기반 증강현실 체험 입니다.</p>
        <p>세 가지 마법의 씨앗으로 자라난 ‘소망의 나무’를</p>
        <p>직접 <span class="underline">키우고</span>, <span class="underline">꾸미고</span>, 누리곰의 축복과 함께</p>
        <p>소망을 <span class="underline">나누는</span> 경험을 놓치지 마세요!”</p>
      </div>
      <div class="button-container">
        <JoinButton @click="handleStartClick" class="info-button" label="Growing" :labelFont="'classic-font'"
          subLabel="시작의 장소에서 소망의 씨앗 심기" color="white-blue" />
        <JoinButton @click="handleGardeningClick" class="info-button" label="Gardening" subLabel="소망의 나무 주변 꾸미기"
          :labelFont="'classic-font'" color="white-blue" />
        <JoinButton @click="handleWishingClick" class="info-button" label="Wishing" subLabel="누리곰에게 소망 나누기"
          :labelFont="'classic-font'" color="white-blue" />
      </div>
      <Title class="title" />
    </section>
    <StepZero />
    <StepOne />
    <StepTwo />
    <StepThree />
    <EventInformation class="event-information" />
    <Footer class="footer" />
  </main>
</template>
<style scoped>
.sub-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow-y: scroll;
  overflow-x: hidden;
  background-color: #0f8a40;
}

.event-information-section {
  position: relative;
  width: 100%;
  height: 672px;
  background: linear-gradient(180deg, #55bb47 0%, #6cc044 50%, #0f8a40 100%);
}

.button-container {
  position: relative;
  top: 55%;
  left: 50%;
  display: flex;
  flex-direction: column;
  gap: 30px;
  transform: translate(-50%, -50%);
}

.info-button {
  width: 280px;
  height: 90px;
  font-size: 27px;
}

.event-information {
  position: relative;
  bottom: -14px;
  background-color: #006241;
}

.footer {
  position: relative;
  bottom: -10px;
  width: 100vw;
  background-color: #ffffff;
}

.info {
  position: absolute;
  width: 100%;
  top: 15%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.info p {
  color: var(--blue_btn_shadow, #2E448E);
  font-size: 13px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.26px;
  text-decoration-style: solid;
  text-decoration-skip-ink: none;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
}

.title {
  position: absolute;
  top: 90%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.underline {
  text-decoration: underline;
}
</style>
