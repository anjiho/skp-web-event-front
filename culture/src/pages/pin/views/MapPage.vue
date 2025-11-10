<script setup>
import { storeToRefs } from 'pinia';
import GeolocationWarningMessage from '../components/map/GeolocationWarningMessage.vue';
import Map from '../components/map/Map.vue';
import Navigation from '../components/map/Navigation.vue';
import useMap from '../hooks/useMap';
import useWatchPosition from '../hooks/useWatchPosition';
import { useMapStore } from '../app/store/useMapStore';

const { watchSuccessCallback, watchErrorCallback } = useMap();
const { isWatchPositionRef } = storeToRefs(useMapStore());
useWatchPosition({
  successCallback: watchSuccessCallback,
  errorCallback: watchErrorCallback,
});
</script>
<template>
  <main class="map-page">
    <Navigation class="navigation" v-if="isWatchPositionRef" />
    <GeolocationWarningMessage class="navigation" v-else />
    <Map />
  </main>
</template>
<style scoped>
.map-page {
  width: 100%;
  height: 100%;
}
</style>
