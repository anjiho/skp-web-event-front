<script setup>
import { storeToRefs } from 'pinia';

import { useMapStore } from '../../app/store/useMapStore.js';
import { useContentStore } from '../../app/store/useContentStore.js';

import Navigation from '../../features/map/Navigation.vue';
import NavigationHeader from '../../features/map/NavigationHeader.vue';
import GeolocationWarningMessage from '../../features/map/GeolocationWarningMessage.vue';

import Map from '../../entities/map/Map.vue';

import useMap from '../../shared/hooks/useMap.js';
import useWatchPosition from '../../shared/hooks/useWatchPosition.js';

const contentStore = useContentStore();
const { selectedContentRef } = storeToRefs(contentStore);
const { isWatchPositionRef } = storeToRefs(useMapStore());

const { watchSuccessCallback, watchErrorCallback } = useMap();
useWatchPosition({
  successCallback: watchSuccessCallback,
  errorCallback: watchErrorCallback,
});
</script>

<template>

  <main v-if="selectedContentRef" class="map-page">
    <header class="header">
      <section class="header-navigation-container">
        <NavigationHeader />
        <Navigation v-if="isWatchPositionRef" />
        <GeolocationWarningMessage v-else />
      </section>
    </header>
    <Map />
  </main>

</template>

<style scoped>
.map-page {
  display: flex;
  align-items: center;
  flex-direction: column;
  height: calc(100 * var(--vh));
  touch-action: none;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
}

.header-navigation-container {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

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

.header-navigation {
  width: 80%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 32px;
  border: 1px solid var(--color-gray-10);
  background: rgba(254, 254, 254, 0.85);
  border-radius: 32px;
}

.direction-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.arrow {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
}

.direction-text {
  margin-top: 8px;
  text-align: center;
  font-size: 14px;
  font-weight: bold;
}

.empty-box {
  flex-grow: 1;
}

.navigation-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  text-wrap: nowrap;
}
</style>
