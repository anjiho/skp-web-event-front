<script setup>
import { defineProps } from 'vue';
const props = defineProps({
  label: String,
  labelSize: String,
  type: String,
  icon: [Object, Function],
  iconSize: String,
  iconProps: Object,
});
</script>
<template>
  <button :class="type && type" type="button">
    <component :class="props.iconSize" v-if="props.icon" :is="props.icon" v-bind="props.iconProps" />
    <p v-if="props.label" class="button-label" :class="props.labelSize">
      {{ props.label }}
    </p>
  </button>
</template>
<style scoped>
.button {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: 0.3s background-color;
  padding-bottom: 2px;
}

.button-label {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

/** button 색상과 사이즈를 조합하여 사용 */
.xs {
  min-width: 80px;
  height: 38px;
  font-size: 12px;
  border-radius: 40px;
  padding: 10px;
}

.sm {
  width: 120px;
  height: 46px;
  padding: 12px 16px;
  border-radius: 40px;
  font-size: 14px;
  font-weight: 700;
}

.md {
  min-width: 120px;
  height: 46px;
  padding: 12px 16px;
  border-radius: 40px;
  font-weight: 600;
  font-size: 14px;
}

.lg {
  font-size: 14px;
  font-weight: 700;
  padding: 12px 0 14px 0;
  width: 90%;
  border-radius: 40px;
}
.xlg {
  width: 100%;
  padding: 12px 16px;
  border-radius: 40px;
}
.intro {
  width: 208px;
  padding: 12px 16px;
  border-radius: 40px;
}
.black {
  background-color: var(--color-black);
  color: var(--color-white);
}
.main {
  background-color: var(--color-primary-400);
  color: var(--color-black);
}
.sub {
  background-color: var(--color-blue-light);
  color: var(--color-black);
}

.gray-xs {
  background-color: var(--color-gray-30);
  color: var(--color-black);
  padding: 8px 14.5px 10px 14.5px;
  font-size: 14px;
  font-weight: 700;
}

.gray-10 {
  background-color: var(--color-gray-10);
  border: 1px solid var(--color-gray-30);
  color: var(--color-gray-50);
}

.gray-20 {
  background-color: var(--color-gray-20);
  color: var(--color-gray-50);
  border: 1px solide var(--color-gray-30);
  border-radius: 40px;
}

.gray-30 {
  background-color: var(--color-gray-30);
  border: 1px solid var(--color-gray-50);
  color: var(--color-black);
}
.light-20 {
  background-color: var(--color-light-20);
}
.disable {
  background-color: var(--color-dark-10);
  color: var(--color-white);
}
.white {
  background-color: var(--color-white);
  border: 1px solid var(--color-primary-400);
  color: var(--color-black);
}

/** chip */

.chip-sm {
  min-width: fit-content;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 40px;
  padding: 8.5px 12px 8.5px 12px;
  transition: all 0.5s;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);
  border-radius: 40px;
}

.chip-md {
  display: flex;
  gap: 5px;
  border-radius: 40px;
  padding: 10.5px 24px 11.5px 24px;
  font-size: 12px;
  font-weight: 500;
  min-width: fit-content;
  transition: all 0.5s;
}

.chip-lg {
  border-radius: 40px;
  padding: 12.5px 24px 13.5px 24px;
  font-size: 12px;
  font-weight: 500;
  min-width: fit-content;
  transition: all 0.5s;
}

.chip-keyword {
  border-radius: 40px;
  padding: 12px 18px;
  min-width: fit-content;
  width: 22vw;
  height: 41px;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.5s;
}
.chip-keyword-lg {
  border-radius: 40px;
  padding: 13px 30px 13px 30px;
  font-size: 14px;
  font-weight: 500;
  min-width: fit-content;
  transition: all 0.5s;
}

.chip-selected {
  background-color: var(--color-primary-300);
  border: 1px solid var(--color-primary-400);
  color: var(--color-black);
}

.chip-default {
  background-color: var(--color-white);
  border: 1px solid var(--color-light-20);
}

.chip-light-gray {
  background-color: var(--color-gray-10);
  color: var(--color-black);
  border: 1px solid var(--color-gray-20);
}
.bottom-navigation-label {
  position: relative;
  font-size: 10px;
}
.modal-button {
  width: 144px;
  height: 46px;
  border-radius: 40px;
}

.content-button-label {
  width: 100%;
  position: absolute;
  top: 50%;
  left: 60%;
  transform: translate(-50%, -50%);
}
.content-button-icon {
  position: absolute;
  top: 50%;
  left: 15%;
  transform: translate(-50%, -50%);
}
</style>
