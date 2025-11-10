<script setup>
import Step from '../atom/Step.vue';

const HELP_TEXT = ['Growing, Gardening, Wishing', '세가지 체험 테마를 선택해요.'];
</script>

<template>
  <section class="step-one">
    <Step label="STEP 1" />
    <p class="title main-green-text danjung-font fix-stroke">체험 테마 선택</p>

    <article class="help-text-container">
      <p v-for="(text, index) of HELP_TEXT" :key="index" class="help-text">{{ text }}</p>
    </article>
  </section>
</template>
<style scoped>
.step-one {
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
  padding-top: 40px;
}
.help-text-container {
  padding: 20px 0 30px 0;
}
.help-text {
  color: white;
  line-height: 22px;
}
.flower {
  position: absolute;
  left: -10px;
  bottom: 0;
}
</style>
