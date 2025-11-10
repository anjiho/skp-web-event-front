<script setup>
import Step from '../atom/Step.vue';
import SeedList from './SeedList.vue';
import TwoFlowerStone from './TwoFlowerStone.vue';

const HELP_TEXT = ['3가지 색깔의 소망의 씨앗 중', 'Peace Pin에 심을 씨앗을 선택해요'];
</script>

<template>
  <section class="step-one">
    <Step label="STEP 2" />
    <p class="title peace-text-container main-green-text danjung-font fix-stroke">소망 씨앗 선택</p>
    <SeedList />

    <article class="help-text-container">
      <p v-for="(text, index) of HELP_TEXT" :key="index" class="help-text">{{ text }}</p>
    </article>
    <TwoFlowerStone class="flower" />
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
  right: -25px;
  bottom: 0;
}
</style>
