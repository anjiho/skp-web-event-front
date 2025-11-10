<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useTemplateStore } from '../../app/store/useTemplateStore';

import Main from '../../features/home/Main.vue';
import Shop from '../../features/home/Shop.vue';

import LanguageButton from '../../shared/components/LanguageButton.vue';
import LogoIcon from '../../shared/icons/paju/LogoIcon.vue';

const { homePageTemplte } = storeToRefs(useTemplateStore());

const currentIndex = ref(0);
const isScroll = ref(false);

const handlePageScroll = (event) => {
  const scrollY = event.target.scrollTop || 0;
  isScroll.value = scrollY > 50;
};
</script>

<template>
  <main class="home-page scroll">
    <header class="home-header" :class="{ 'home-header-active': isScroll }">
      <div class="header-logo">
        <LogoIcon />
      </div>
      <p class="home-header-title text-xl text-bold">{{ homePageTemplte.headerLabel }}</p>

      <LanguageButton class="language-button" />
    </header>

    <Main @scroll="handlePageScroll" v-if="currentIndex === 0" />
    <Shop v-else-if="currentIndex === 1" />
    <section v-else class="error-section">
      <p>잘못 된 접근입니다.</p>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 92vh;
  margin-bottom: 12vh;
  overflow-y: auto;
  overflow-x: hidden;
  background-color: var(--color-primary-100);
}

.home-header {
  position: fixed;
  height: 52px;
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0 16px;
  gap: 8px;
  touch-action: none;
  z-index: 3;
  transition: background-color 0.3s;
}

.home-header-active {
  background-color: var(--color-white);
}

.header-logo {
  position: relative;
  top: 1px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
}

.header-button {
  width: 28px;
  height: 28px;
  background-color: black;
}

.speaker-button {
  position: absolute;
}

.language-button {
  position: absolute;
  right: 16px;
  top: 12.5px;
}

.home-header-title {
  position: relative;
  top: 2px;
}
</style>
