<script setup>
import BottomNavigation from './features/content/BottomNavigation.vue';

import useCheckUserAgent from './shared/hooks/useCheckUserAgent';
import useSetVh from './shared/hooks/useSetVh';

const { isBlock } = useCheckUserAgent();
useSetVh();
</script>

<template>
  <div v-if="isBlock" class="block" />
  <Suspense fallback="로딩 중...">
    <router-view v-slot="{ Component, route }">
      <transition v-if="!route.path.includes('docent')" name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
      <component v-else :is="Component" />
      <BottomNavigation v-if="route.path.includes('content')" />
    </router-view>
  </Suspense>
</template>

<style scoped></style>
