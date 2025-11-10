<script setup>
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import Button from '../../shared/components/Button.vue';
import SettingIcon from '../../shared/icons/SettingIcon.vue';
import MapIcon from '../../shared/icons/MapIcon.vue';
import ChatIcon from '../../shared/icons/ChatIcon.vue';
import CampIcon from '../../shared/icons/CampIcon.vue';

const router = useRouter();
const { isKorean } = storeToRefs(useLanguageStore());
const tabRef = ref(router.currentRoute.value.name);

const navItems = [
  {
    label: () => (isKorean.value ? '홈' : 'Home'),
    icon: SettingIcon,
    route: '/content/home',
    activeCheck: 'Home',
  },
  {
    label: () => (isKorean.value ? '지도' : 'Map'),
    icon: MapIcon,
    route: '/content/map',
    activeCheck: 'Map',
  },
  {
    label: () => (isKorean.value ? '채팅' : 'Chat'),
    icon: ChatIcon,
    route: '/content/main/chat',
    activeCheck: 'MainChat',
  },
  {
    label: () => (isKorean.value ? '캠프 그리브스' : 'Camp Greaves'),
    icon: CampIcon,
    route: '/content/chat',
    activeCheck: 'Chat',
  },
];

const navigate = (route) => {
  router.push(route);
};

watch(
  () => router.currentRoute.value.name,
  (newVal) => {
    tabRef.value = newVal;
  }
);
</script>

<template>
  <nav class="bottom-navigation">
    <Button
      v-for="(item, index) in navItems"
      :key="index"
      class="button"
      :class="tabRef === item.activeCheck ? 'bottom-navigation-button-active' : 'bottom-navigation-button'"
      @click="() => navigate(item.route)"
      :label="item.label()"
      :icon="item.icon"
      iconSize="icon-md"
      labelSize="text-xs"
    />
  </nav>
</template>

<style scoped>
.bottom-navigation {
  position: fixed;
  bottom: 0;
  left: 0;
  max-width: 100vw;
  min-width: 100vw;
  height: calc(8 * var(--vh));
  padding: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
  background-color: var(--color-white);
  z-index: 999;
  touch-action: none;
}

.bottom-navigation-button-active {
  color: var(--color-primary-900);
  fill: var(--color-primary-900);
  height: 100%;
  min-width: 89px;
}

.bottom-navigation-button {
  height: 100%;
  color: var(--color-dark-10);
  fill: var(--color-dark-10);
  z-index: 999;
  min-width: 89px;
}
</style>
