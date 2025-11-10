<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import src from '../app/constants/getImage';
import PeacePinButton from '../components/main/PeacePinButton.vue';
import Title from '../components/main/Title.vue';
import SeedOne from '../components/main/SeedOne.vue';
import PrevButton from '../components/main/PrevButton.vue';
import NextButton from '../components/main/NextButton.vue';
import SeedThree from '../components/main/SeedThree.vue';
import SeedTwo from '../components/main/SeedTwo.vue';

const router = useRouter();
const currentSeedRef = ref(0);
const transitionRef = ref('');

const handleJoinClick = () => {
  localStorage.setItem('seed', currentSeedRef.value);
  switch (currentSeedRef.value) {
    case 0:
      router.push({
        name: 'Map',
      });
      break;
    case 1:
      router.push({
        name: 'Map',
      });
      break;
    case 2:
      router.push({
        name: 'Map',
      });
      break;
    default:
      router.push({
        name: 'Map',
      });
  }

};

const handlePrevClick = () => {
  transitionRef.value = 'slide-left';
  if (currentSeedRef.value > 0) {
    currentSeedRef.value -= 1;
  } else {
    currentSeedRef.value = 2;
  }
};

const handleNextClick = () => {
  transitionRef.value = 'slide-right';
  if (currentSeedRef.value < 2) {
    currentSeedRef.value += 1;
  } else {
    currentSeedRef.value = 0;
  }
};

const seedComponent = computed(() => {
  switch (currentSeedRef.value) {
    case 0:
      return SeedOne;
    case 1:
      return SeedTwo;
    case 2:
      return SeedThree;
    default:
      return SeedOne;
  }
});
</script>

<template>
  <main class="main-page">
    <Title />
    <transition :name="transitionRef" mode="out-in">
      <component :is="seedComponent" />
    </transition>
    <PeacePinButton class="join-button" @click="handleJoinClick" />
    <PrevButton @click="handlePrevClick" class="prev-button y-center" />
    <NextButton @click="handleNextClick" class="next-button y-center" />
    <img class="background" :src="src.MAIN_BG" alt="" />
  </main>
</template>

<style scoped>
.main-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
}

.background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: -1;
}

.prev-button {
  left: 10px;
}

.next-button {
  right: 10px;
}
</style>
