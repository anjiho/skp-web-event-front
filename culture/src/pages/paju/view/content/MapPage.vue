<script setup>
import { ref, onMounted, computed, watch } from 'vue';

import { storeToRefs } from 'pinia';

import { useMapStore } from '../../app/store/useMapStore.js';
import { useMainContentStore } from '../../app/store/useMainContentStore.js';
import { useContentStore } from '../../app/store/useContentStore.js';

import Navigation from '../../features/map/Navigation.vue';
import NavigationHeader from '../../features/map/NavigationHeader.vue';
import GeolocationWarningMessage from '../../features/map/GeolocationWarningMessage.vue';

import Map from '../../entities/map/Map.vue';
import ContentCard from '../../entities/content/ContentCard.vue';

import Button from '../../shared/components/Button.vue';
import Modal from '../../shared/components/Modal.vue';
import BottomSheet from '../../shared/components/BottomSheet.vue';
import SkeletonLoading from '../../shared/components/SkeletonLoading.vue';
import useResizing from '../../shared/hooks/useResizing.js';
import useMap from '../../shared/hooks/useMap.js';
import useWatchPosition from '../../shared/hooks/useWatchPosition.js';
import useGetMapHeader from '../../shared/hooks/useGetMapHeader.js';
import useModal from '../../shared/hooks/useModal.js';
import CrosshairIcon from '../../shared/icons/CrosshairIcon.vue';
import { useGameStore } from '../../app/store/useGameStore.js';

const isModal = ref(false);
const toggleModal = () => {
  isModal.value = !isModal.value;
};
const { mainContentList } = storeToRefs(useMainContentStore());
const { gameListRef } = storeToRefs(useGameStore());
const contentStore = useContentStore();
const { clearSelectedContent, contentChacngeTimer } = contentStore;
const { selectedContentRef, isContentLoading, categoryRef } = storeToRefs(contentStore);
const { isWatchPositionRef } = storeToRefs(useMapStore());
const { currentHeader } = useGetMapHeader();
const {
  handleTouchStart,
  handleTouchMove,
  handleTouchEnd,
  isTouchRef,
  newHeightRef,
  isOpen,
  hideBottomSheet,
  openBottomSheet,
} = useResizing();
const { getModalOption } = useModal({ toggleModal });
const positionModalOption = getModalOption('position');

const displayContentListRef = computed(() => {
  if (categoryRef.value === 1) {
    return mainContentList.value;
  } else if (categoryRef.value === 2) {
    return gameListRef.value;
  } else {
    return [...mainContentList.value, ...gameListRef.value];
  }
});
const { watchSuccessCallback, watchErrorCallback, setMapCenterByUserMarker } = useMap();
const { getWatchState } = useWatchPosition({
  successCallback: watchSuccessCallback,
  errorCallback: watchErrorCallback,
});

const handleCategoryClick = ({ category }) => {
  contentChacngeTimer();
  clearSelectedContent();
  categoryRef.value = category;
};
const handlePositionClick = () => {
  if (!isWatchPositionRef.value) {
    toggleModal();
  } else {
    getWatchState();
    setMapCenterByUserMarker();
  }
};

const cleanup = () => {
  isModal.value = false;
  isOpen.value = false;
  hideBottomSheet();
};

watch(selectedContentRef, () => {
  if (selectedContentRef.value) {
    cleanup();
  } else if (!selectedContentRef.value) {
    openBottomSheet();
  }
});

onMounted(() => {
  if (selectedContentRef.value) {
    hideBottomSheet();
  } else {
    contentChacngeTimer();
  }
});
</script>

<template>
  <main class="map-page">
    <Transition name="fade">
      <Modal
        v-if="isModal"
        :modal-text-list="positionModalOption.modalTextList"
        :button-config-list="positionModalOption.buttonConfigList"
        :background-click="positionModalOption.backgroundClick"
      />
    </Transition>
    <header class="header">
      <section v-if="selectedContentRef" class="header-navigation-container">
        <NavigationHeader />
        <Navigation v-if="isWatchPositionRef" />
        <GeolocationWarningMessage v-else />
      </section>

      <nav v-if="!selectedContentRef" class="header-category-container scroll">
        <Button
          v-for="nav of currentHeader"
          :key="nav.id"
          @click="handleCategoryClick({ category: nav.category })"
          class="chip-sm"
          :class="nav.category === categoryRef ? 'chip-selected' : 'chip-default'"
          :label="nav.label"
          :label-size="'text-xs text-semi-bold'"
          :icon="nav.icon"
        />
      </nav>
    </header>
    <Map />
    <BottomSheet
      :newHeightRef="newHeightRef"
      :isTouchRef="isTouchRef"
      :handleTouchStart="handleTouchStart"
      :handleTouchMove="handleTouchMove"
      :handleTouchEnd="handleTouchEnd"
    >
      <SkeletonLoading class="content-loading" v-if="isContentLoading" :length="2" />
      <div v-else class="content-container scroll">
        <template v-if="selectedContentRef">
          <transition appear name="list">
            <ContentCard :content="selectedContentRef" />
          </transition>
        </template>
        <template v-else>
          <TransitionGroup appear name="list">
            <ContentCard
              v-for="content in displayContentListRef"
              :key="content.id + content.title"
              :content="content"
            />
          </TransitionGroup>
        </template>
      </div>
    </BottomSheet>
    <Button
      v-if="!selectedContentRef"
      @click="handlePositionClick"
      class="cross-hair button"
      :icon="CrosshairIcon"
      icon-size="icon-md"
    />

    <div v-show="isModal" class="overlay" />
    <div v-show="isOpen" class="overlay" />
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

.header-category-container {
  width: 100vw;
  display: flex;
  gap: 4px;
  padding: 16px;
  overflow-x: scroll;
}

.content-loading {
  z-index: 999;
  width: 90%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.content-container {
  position: relative;
  padding: 8px 16px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  overflow-y: scroll;
  background-color: var(--color-white);
  z-index: 1;
}

.content-container-transition {
  transition: 0.5s;
}

.cross-hair {
  position: fixed;
  right: 20px;
  bottom: calc(40 * var(--vh));
  width: 40px;
  height: 40px;
  background-color: var(--color-white);
  border-radius: 50%;
  box-shadow: 0px 4px 20px rgba(225, 225, 225, 0.8);
  z-index: 0;
  padding-bottom: 0;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100 * var(--vh));
  background-color: rgba(0, 0, 0, 0.5);
  display: block;
  z-index: 2;
}

.arrow {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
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
</style>
