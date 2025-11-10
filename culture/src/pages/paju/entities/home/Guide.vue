<script setup>
import { defineProps } from 'vue';
import SpeakerButton from '../../shared/components/SpeakerButton.vue';

const props = defineProps({
  guideList: {
    type: Array,
    required: true,
  },
  speakerPosition: {
    type: String,
  },
});
</script>
<template>
  <section class="guide-section">
    <article class="guide-container">
      <p v-for="(g, index) of props.guideList" :key="index">{{ g }}</p>
      <SpeakerButton class="speaker-button" />
    </article>
  </section>
</template>
<style scoped>
.guide-section {
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 15px;
  z-index: 1;
}
.guide-container {
  position: relative;
  width: 80%;
  padding: 12px;
  background-color: var(--color-light-10);
  border-radius: 12px;
}
.icon-container {
  color: var(--color-blue-main);
  padding: 6px;
}
.right {
  flex-direction: row-reverse;
}
.qoutation-start {
  position: absolute;
  left: -10px;
  top: -10px;
}
.qoutation-end {
  position: absolute;
  right: -10px;
  bottom: -10px;
}

.speaker-button {
  position: absolute;
  right: 10px;
  bottom: -18px;
  padding: 3px;
  background-color: var(--color-primary-300);
  border-radius: 50%;
  filter: drop-shadow(0px 2px 8px rgba(58, 58, 58, 0.3));
}
</style>
