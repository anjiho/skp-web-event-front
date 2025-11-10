<script setup>
import { ref, onMounted, computed } from 'vue';
import { storeToRefs } from 'pinia';

import { useContentStore } from '../../app/store/useContentStore';
import { useExhibitionStore } from '../../app/store/useExhibitionStore';

import Map from '../../entities/content/components/Map.vue';
import ContentCard from '../../entities/content/components/ContentCard.vue';
import BottomNavigation from '../../entities/content/components/BottomNavigation.vue';

import Button from '../../shared/components/Button.vue';
import Modal from '../../shared/components/Modal.vue';
import CrosshairIcon from '../../shared/icons/CrosshairIcon.vue';
import useResizing from '../../shared/hooks/useResizing.js';
import useMap from '../../shared/hooks/useMap.js';
import useWatchPosition from '../../shared/hooks/useWatchPosition.js';
import useGetMapHeader from '../../shared/hooks/useGetMapHeader';
import useModal from '../../shared/hooks/useModal';
import { LOADING } from '../../shared/resources/main';

const isModal = ref(false);
const toggleModal = () => {
  isModal.value = !isModal.value;
};
const { exhibitionRef } = storeToRefs(useExhibitionStore());

const contentStore = useContentStore();
const { clearSelectedContent, getExhibitionContentList, getLocationContentList, contentChacngeTimer } = contentStore;
const { contentListRef, selectedContentRef, detailedLocationRef, isContentLoading } = storeToRefs(contentStore);
const { currentHeader } = useGetMapHeader();
const { handleTouchStart, handleTouchMove, handleTouchEnd, isTouchRef, newHeightRef, isOpen } = useResizing();
const getModal = useModal({ toggleModal });
const positionModalOption = getModal('position');

const displayContentListRef = computed(() => {
  if (exhibitionRef.value === 'main') {
    const mainContentList = getExhibitionContentList({ exhibition: exhibitionRef.value });
    const locationContentList = getLocationContentList({
      contentListParam: mainContentList,
      detailedLocation: detailedLocationRef.value,
    });

    return locationContentList;
  } else if (exhibitionRef.value === 'pavilion') {
    const pavilionContentList = getExhibitionContentList({ exhibition: exhibitionRef.value });
    const locationContentList = getLocationContentList({
      contentListParam: pavilionContentList,
      detailedLocation: detailedLocationRef.value,
    });

    return locationContentList;
  } else {
    return contentListRef.value;
  }
});
const displaySelectedContentList = computed(() => {
  const isSelectedContent = selectedContentRef.value !== 0;
  if (isSelectedContent) {
    return selectedContentRef.value;
  } else {
    return [];
  }
});
const { watchSuccessCallback, watchErrorCallback, setMapCenterByUserMarker } = useMap();
const { getWatchState, isWatchPositionRef } = useWatchPosition({
  successCallback: watchSuccessCallback,
  errorCallback: watchErrorCallback,
});

const handleLocationClick = ({ location }) => {
  contentChacngeTimer();
  clearSelectedContent();
  detailedLocationRef.value = location;
};
const handlePositionClick = () => {
  if (!isWatchPositionRef.value) {
    toggleModal();
  } else {
    getWatchState();
    setMapCenterByUserMarker();
  }
};

onMounted(() => {
  contentChacngeTimer();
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
      <nav class="header-nav scroll">
        <Button
          v-for="nav of currentHeader"
          :key="nav.id"
          @click="handleLocationClick({ location: nav.location })"
          class="chip-sm"
          :class="nav.location === detailedLocationRef ? 'chip-gray' : 'chip-white'"
          :label="nav.label"
          :icon="nav.icon"
        />
      </nav>
    </header>
    <Map />
    <section
      class="content-wrapper"
      :style="{ height: `${newHeightRef}px` }"
      :class="!isTouchRef && 'content-container-transition'"
    >
      <div
        class="content-container-header"
        :class="isTouchRef && 'content-container-header-active'"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
      >
        <div class="bar" />
      </div>
      <img v-if="isContentLoading" class="content-loading" :src="LOADING" />
      <div v-else class="content-container scroll">
        <template v-if="displaySelectedContentList.length !== 0">
          <TransitionGroup appear name="list">
            <ContentCard v-for="content in displaySelectedContentList" :key="content.id" :content="content" />
          </TransitionGroup>
        </template>
        <template v-else>
          <ContentCard
            v-for="content in displayContentListRef"
            :key="content.id + content.exhibition"
            :content="content"
          />
        </template>
      </div>
    </section>
    <Button @click="handlePositionClick" class="cross-hair button" :icon="CrosshairIcon" icon-size="icon-md" />
    <BottomNavigation />
    <div v-show="isOpen" class="overlay" />
  </main>
</template>

<style scoped>
.map-page {
  display: flex;
  align-items: center;
  flex-direction: column;
  height: calc(85 * var(--vh));
  touch-action: none;
  background-color: var(--color-gray-10);
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
}

.header-nav {
  width: 100vw;
  display: flex;
  gap: 4px;
  padding: 15px 17px 16px 16px;
  overflow-x: scroll;
}
.content-loading {
  z-index: 999;
  width: 80px;
  height: 80px;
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

.content-container-header {
  position: sticky;
  top: 0;
  left: 0;
  min-height: 40px;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-white);
  transition: 0.5s background-color;
  z-index: 2;
  touch-action: none;
  box-shadow: 0 -10px 10px -10px rgba(0, 0, 0, 0.2);
  border-radius: 4px 4px 0 0;
}

.content-container-header-active {
  background-color: var(--color-gray-20);
}

.bar {
  border-radius: 8px;
  background: var(---LIght-030, #e2e2e2);
  width: 32px;
  height: 4px;
  flex-shrink: 0;
}

.content-wrapper {
  position: fixed;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(30 * var(--vh));
  left: 0;
  bottom: calc(8 * var(--vh));
  background-color: var(--color-white);
  border-radius: 12px 12px 0 0;
  transition: none;
  z-index: 3;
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
  z-index: 2;
  display: block;
}
</style>
