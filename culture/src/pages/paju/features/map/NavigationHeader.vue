<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useContentStore } from '../../app/store/useContentStore';
import LeftArrow from '../../shared/icons/LeftArrow.vue';

const contentStore = useContentStore();
const route = useRoute();
const router = useRouter();
const handleCloseClick = () => {
  contentStore.clearSelectedContent();
  if (route.name !== 'Map') router.go(-1);
};
</script>
<template>
  <nav class="header-navigation-header scroll">
    <LeftArrow @click="handleCloseClick" class="icon-md" />
    <p class="navigation-title">{{ contentStore.selectedContentRef.title }}</p>
  </nav>
</template>
<style scoped>
.header-navigation-header {
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  overflow-x: scroll;
  background-color: var(--color-black);
  color: var(--color-white);
}

.navigation-title {
  position: absolute;
  left: 50%;
  text-wrap: nowrap;
  transform: translateX(-50%);
}
</style>
