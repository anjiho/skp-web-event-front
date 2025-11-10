<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  color: String,
  label: String,
  subLabel: String,
  labelFont: String,
});
</script>

<template>
  <div class="button-container">
    <button
      class="custom-button"
      :class="[props.color === 'red' && 'main-bg-red', props.color === 'white-blue' && 'main-bg-white']"
    >
      <p
        class="fix-stroke button-label"
        :class="[
          props.color === 'red' && 'label-red text-white',
          props.color === 'white-blue' && 'text-blue',
          '::v-deep ' + props.labelFont,
        ]"
      >
        {{ props.label }}
      </p>

      <p v-if="props.subLabel" class="sub-label simple-font">{{ props.subLabel }}</p>
    </button>
    <figure class="button-back" :class="props.color === 'red' ? 'back-red' : 'back-blue'" />
  </div>
</template>

<style scoped>
.button-container {
  position: relative;
}
.custom-button {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 8px;
  border-radius: 50px;
  z-index: 2;
}

.button-label {
  white-space: nowrap;
  z-index: 2;
  font-weight: 500;
}
.sub-label {
  font-size: 13px;
  color: #5569b2;
}
.button-back {
  position: absolute;
  width: 100%;
  height: 100%;
  bottom: -5px;
  border-radius: 50px;
  z-index: 1;
  left: 0;
}

.main-bg-red {
  background: linear-gradient(#ee534e 0%, #c73532 100%);
}
.back-red {
  background-color: #ae2224;
}
.text-white {
  color: white;
}

.main-bg-white {
  background: linear-gradient(180deg, #ffffff 0%, #cccfee 100%);
}
.text-blue {
  color: #5569b2;
}
.back-blue {
  background-color: #949dd6;
}
</style>
