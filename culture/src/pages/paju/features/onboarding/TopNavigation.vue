<script setup>
import { storeToRefs } from 'pinia';
import { useOnboardingStore } from '../../app/store/useOnboardingStore';
import Button from '../../shared/components/Button.vue';
const { prevStep } = useOnboardingStore();
const { stepRef } = storeToRefs(useOnboardingStore());

const handlePrevClick = () => {
  prevStep();
};
</script>
<template>
  <nav class="nav">
    <Button label="뒤로가기" @click="handlePrevClick" />
    <div class="nav-item" :class="{ 'nav-item-current': stepRef >= 1 }">
      <p>1</p>
    </div>
    <div class="nav-item" :class="{ 'nav-item-current': stepRef >= 2 }">
      <p>2</p>
    </div>
    <div class="nav-item" :class="{ 'nav-item-current': stepRef >= 3 }">
      <p>3</p>
    </div>
  </nav>
</template>
<style scoped>
.nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
.nav-item {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: red;
  border-radius: 50%;
}
.nav-item-current {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: blue;
  border-radius: 50%;
}
</style>
