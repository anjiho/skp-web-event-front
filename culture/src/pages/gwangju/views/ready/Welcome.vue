<script setup>
import { ref } from 'vue';
import Slide from '../../entities/ready/components/Slide.vue';
import Header from '../../features/onboarding/components/Header.vue';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

const isSmallDevice = ref(document.body.clientWidth < 380 || document.body.clientHeight < 700);

const { isKorean } = storeToRefs(useLanguageStore());

const KOREA_ANNOUNCEMENT_TEXT_LIST = [
  'Wi-Fi 또는 모바일 네트워크 환경에 따라 AI 음성가이드 실행이 원활하지 않을 수 있습니다.',
  'AI 음성가이드 실행 중 로딩이 걸리거나 음성이 나오지 않는 경우 브라우저 창을 끄고 다시 접속해주세요.',
  '2018년 이전 단말 iOS 14버전 이하, AOS 9버전 이하에서는 AR 도슨트 실행이 불가능합니다.',
  '일부 외국산 단말기의 경우 AR 도슨트 실행이 불가할 수 있습니다.',
];
const ENGLISH_ANNOUNCEMENT_TEXT_LIST = [
  'Depending on your Wi-Fi or mobile network environment, the audio guide may not work smoothly.',
  'If the service freezes or there is no audio, please close the browser window and try reconnecting.',
  'Devices manufactured before 2018, iOS versions below 14, and Android versions below 9 cannot run the AR function.',
  'Some foreign-manufactured devices may not be able to run the AR function.',
];
</script>

<template>
  <main class="welcome-page">
    <Header class="header" />
    <Slide class="slide" />
    <div class="announcement" :class="isSmallDevice ? 'announcement-small-device' : 'announcement-large-device'">
      <p class="announcement-title">{{ isKorean ? '서비스 이용 안내' : 'Usage Information' }}</p>
      <ol class="announcement-content-list">
        <li v-for="(text, index) in isKorean ? KOREA_ANNOUNCEMENT_TEXT_LIST : ENGLISH_ANNOUNCEMENT_TEXT_LIST"
          class="announcement-content-item" :key="index">
          {{ text }}
        </li>
      </ol>
      <p class="announcement-contact">
        {{ isKorean ? '서비스 문의처: playar_cs@skplanet.com' : 'Service Contact: playar_cs@skplanet.com' }}
      </p>
    </div>
  </main>
</template>

<style scoped>
.welcome-page {
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  position: relative;
  top: calc(2 * var(--vh));
  width: 304px;
  margin: 0 12px calc(5 * var(--vh)) 0;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}

.logo-image {
  width: 140px;
  height: 35px;
}

.button-container {
  position: fixed;
  bottom: calc(5 * var(--vh));
  transition: 0.3s background-color;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.submit-button {
  width: fit-content;
}

.slide {
  position: fixed;
  top: 44%;
  left: 50%;
  width: 100%;
  transform: translate(-50%, -50%);
}

.announcement {
  position: fixed;
  bottom: 13px;
  left: 0;
  width: 100%;
  padding: 0 5% 0 5%;
  letter-spacing: -0.5px;
  font-weight: 400;
  text-align: left;
  color: #767676;
}

.announcement-title {
  text-align: center;
  font-size: 13px;
  font-weight: 500;
  color: #4c5156;
  padding-bottom: 2px;
}

.announcement-contact {
  font-size: 10px;
  font-weight: 500;
  color: #10181f;
  padding-top: 2px;
}

.announcement-small-device {
  font-size: 8px;
  line-height: 12px;
}

.announcement-large-device {
  font-size: 11px;
  line-height: 15px;
}

.announcement-content-item {
  list-style: circle;
}
</style>
