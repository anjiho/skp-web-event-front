<script setup>
import Step from '../atom/Step.vue';
import LeftFlower from './LeftFlower.vue';
const HELP_TEXT = ['소망이 이루어지길 바라는 마음을 모아', '촬영한 영상을 SNS에 공유해보아요!'];
</script>

<template>
  <section class="step-three">
    <Step label="STEP 4" />
    <p class="title peace-text-container main-green-text danjung-font fix-stroke">SNS에 공유하기</p>
    <article class="sns-container">
      <img src="https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/snsmock.png" class="sns-mock" />

      <LeftFlower class="left-flower" />
    </article>

    <article class="help-text-container">
      <p v-for="(text, index) of HELP_TEXT" :key="index" class="help-text">{{ text }}</p>
    </article>
  </section>
</template>
<style scoped>
.step-three {
  position: relative;
  padding-bottom: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.title {
  font-size: 24px;
  font-weight: bold;
  padding: 30px 0;
}

.sns-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sns-mock {
  margin-left: 4%;
  z-index: 1;
  width: 70%;
}

.right-grass {
  position: absolute;
  right: -30%;
  bottom: 0;
}

.left-flower {
  position: absolute;
  left: -20%;
  top: 10%;
}

.help-text-container {
  padding: 20px 0 30px 0;
}

.help-text {
  color: white;
  line-height: 22px;
}
</style>
