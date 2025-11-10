<script setup>
import Step from '../atom/Step.vue';
import LeftGrass from './LeftGrass.vue';
import PhoneMock from './PhoneMock.vue';
import Pin from './Pin.vue';

const HELP_TEXT = ['선택한 씨앗마다 다른 테마별 AR이벤트를', '경험하고, 카메라 버튼을 통해 기록해보아요.'];
</script>

<template>
  <section class="step-two">
    <Step label="STEP 3" />
    <article class="peace-text-container">
      <figure class="peace-text-first">
        <p class="peace-text title main-green-text danjung-font fix-stroke">AR을 체험하고 기록</p>
      </figure>
    </article>
    <article class="mock-container">
      <PhoneMock class="phone-mock" />
      <Pin class="pin" />
      <LeftGrass class="left-grass" />
    </article>
    <article class="help-text-container">
      <p v-for="(text, index) of HELP_TEXT" :key="index" class="help-text">{{ text }}</p>
    </article>
  </section>
</template>

<style scoped>
.step-two {
  position: relative;
  padding: 40px 0;
  overflow-x: hidden;
}
.bar {
  width: 100%;
}
.peace-text-container {
  padding: 50px 0 30px 0;
}
.peace-text-first {
  display: flex;
  align-items: center;
  justify-content: center;
}
.peace-img {
  position: relative;
  top: -6px;
  width: 110px;
}
.peace-text {
  font-size: 24px;
  font-weight: bold;
}
.mock-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.phone-mock {
  z-index: 1;
}
.pin {
  position: absolute;
  left: 45%;
  bottom: -9%;
  z-index: 1;
}
.left-grass {
  position: absolute;
  right: 55%;
  bottom: 0%;
}
.help-text-container {
  padding: 20px 0 30px 0;
}
.help-text {
  color: white;
  line-height: 22px;
}
.two-flower-stone {
  position: absolute;
  right: -10px;
  bottom: 20px;
}
</style>
