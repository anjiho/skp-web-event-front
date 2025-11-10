<script setup>
import { computed, nextTick, onMounted, ref, defineProps } from 'vue';
import { useRouter, onBeforeRouteLeave } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useContentStore } from '../../app/store/useContentStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useExhibitionStore } from '../../app/store/useExhibitionStore';
import BottomNavigation from '../../entities/content/components/BottomNavigation.vue';
import ContentCard from '../../entities/content/components/ContentCard.vue';
import MainBanner from '../../entities/banner/MainBanner.vue';
import PavilionBanner from '../../entities/banner/PavilionBanner.vue';
import Button from '../../shared/components/Button.vue';
import KoreanIcon from '../../shared/icons/biennalle/KoreanIcon.vue';
import EnglishIcon from '../../shared/icons/biennalle/EnglishIcon.vue';
import { HOME_GUIDE_ICON, LOGO } from '../../shared/resources/main';
import { OVERVIEW_LIST_KO, OVERVIEW_LIST_EN } from '@/assets/constants/OVERVIEW_LIST';

const router = useRouter();
const props = defineProps({
  finishId: {
    type: String,
    required: false,
  },
  contentId: {
    type: String,
    required: false,
  },
});

let loadingTimer;
const { isKorean, languageRef } = storeToRefs(useLanguageStore());
const { exhibitionRef } = storeToRefs(useExhibitionStore());
const { setInitLanguange } = useLanguageStore();
const { setExhibition, getCurrentExhibitionLebel } = useExhibitionStore();
const { getExhibitionContentList, getContentExhibitionType } = useContentStore();

const currentExhibitionLabelRef = ref(getCurrentExhibitionLebel({ exhibition: exhibitionRef.value }));
const currentExhibitionTypeRef = ref(exhibitionRef.value);
const isLoadingRef = ref(false);

const overViewListRef = computed(() => {
  if (isKorean.value) {
    if (currentExhibitionTypeRef.value === 'main') {
      return OVERVIEW_LIST_KO;
    } else {
      return [OVERVIEW_LIST_KO[1], OVERVIEW_LIST_KO[0]];
    }
  } else {
    if (currentExhibitionTypeRef.value === 'main') {
      return OVERVIEW_LIST_EN;
    } else {
      return [OVERVIEW_LIST_EN[1], OVERVIEW_LIST_EN[0]];
    }
  }
});

const displayContentListRef = computed(() => {
  toggleLoading();
  if (currentExhibitionTypeRef.value === 'main') {
    const exhibitionFilterContentList = getExhibitionContentList({ exhibition: 'main' });
    return exhibitionFilterContentList;
  } else {
    const exhibitionFilterContentList = getExhibitionContentList({ exhibition: 'pvilion' });
    return exhibitionFilterContentList;
  }
});
const isDropdown = ref(false);

const toggleDropdown = () => {
  isDropdown.value = !isDropdown.value;
};
const setIsFirstTime = () => {
  const isFirstTime = localStorage.getItem('isFirstTime') === 'true';
  if (!isFirstTime) {
    localStorage.setItem('chatList', JSON.stringify([]));
    localStorage.setItem('isFirstTime', true);
  }
};
const handleLanguageClick = ({ language }) => {
  if (language !== languageRef.value) {
    setIsFirstTime();
  }
  setInitLanguange({ language });
  currentExhibitionLabelRef.value = getCurrentExhibitionLebel({ exhibition: currentExhibitionTypeRef.value });
};
const handleExhibitionClick = ({ exhibition }) => {
  if (exhibition !== exhibitionRef.value) {
    setIsFirstTime();
  }
  setExhibition({ exhibition });
  currentExhibitionLabelRef.value = getCurrentExhibitionLebel({ exhibition });
  currentExhibitionTypeRef.value = exhibition;
  toggleDropdown();
};

const handleOverViewClick = (id) => {
  const href = window.location.href;
  localStorage.setItem('prevUrl', href);

  let contentId = id == 1 ? 888 : 999;
  router.push(`/content/${contentId}`);
};

const toggleLoading = () => {
  if (loadingTimer) clearTimeout(loadingTimer);
  isLoadingRef.value = true;
  loadingTimer = setTimeout(() => {
    isLoadingRef.value = false;
  }, 1000);
};

onMounted(async () => {
  const isPrevDocentFinish = props.finishId;
  const isPrevDocentExit = props.contentId;

  if (isPrevDocentFinish) {
    const exhibition = getContentExhibitionType({ contentId: +props.finishId });
    setExhibition({ exhibition });
    currentExhibitionLabelRef.value = getCurrentExhibitionLebel({ exhibition });
    currentExhibitionTypeRef.value = exhibition;
  }
  if (isPrevDocentExit) {
    const exhibition = getContentExhibitionType({ contentId: +props.contentId });
    setExhibition({ exhibition });
    currentExhibitionLabelRef.value = getCurrentExhibitionLebel({ exhibition });
    currentExhibitionTypeRef.value = exhibition;
  }
  await nextTick();
  const homePage = document.querySelector('.home-page');
  const homeScroll = sessionStorage.getItem('homeScroll');
  if (homePage && homeScroll) {
    homePage.scrollTo(0, homeScroll);
  }
});

onBeforeRouteLeave(() => {
  const homePage = document.querySelector('.home-page');

  sessionStorage.setItem('homeScroll', homePage.scrollTop);
});
</script>

<template>
  <main class="home-page">
    <header class="home-header">
      <div class="header-side header-left">
        <img class="logo-image" :src="LOGO" alt="" />
      </div>
      <li class="exhibition-list">
        <ul
          @click="handleExhibitionClick({ exhibition: 'main' })"
          class="exhibition-button"
          :class="[currentExhibitionTypeRef === 'main' ? 'title-20px exhibition-button-active' : 'title-20px-400']"
        >
          <p v-show="isKorean">본전시</p>
          <p v-show="!isKorean">Main</p>
        </ul>
        <ul class="middle-bar" />
        <ul
          @click="handleExhibitionClick({ exhibition: 'pavilion' })"
          class="exhibition-button"
          :class="[currentExhibitionTypeRef === 'pavilion' ? 'title-20px exhibition-button-active' : 'title-20px-400']"
        >
          <p v-show="isKorean">파빌리온</p>
          <p v-show="!isKorean">Pavilion</p>
        </ul>
        <div
          class="bottom-bar"
          :class="[
            !isKorean && 'bottom-bar-english',
            currentExhibitionTypeRef === 'pavilion' && 'bottom-bar-move',
            !isKorean && currentExhibitionTypeRef === 'pavilion' && 'bottom-bar-move-english',
          ]"
        />
      </li>
      <div class="header-side header-right">
        <Button
          class="language-button"
          @click="isKorean ? handleLanguageClick({ language: 'en' }) : handleLanguageClick({ language: 'ko' })"
          :icon="isKorean ? EnglishIcon : KoreanIcon"
          :iconProps="{ fill: '#10181F', textColor: 'white' }"
        />
      </div>
    </header>

    <section class="home-banner-container">
      <TransitionGroup name="banner">
        <MainBanner v-if="currentExhibitionTypeRef === 'main'" />
        <PavilionBanner v-if="currentExhibitionTypeRef === 'pavilion'" />
      </TransitionGroup>
    </section>
    <section class="home-overview-container">
      <div class="content-list-title content-list-title-docent">
        <div class="title-image-container">
          <img class="content-list-title-icon" :src="HOME_GUIDE_ICON" alt="guide-icon" />
        </div>
        <p v-if="isKorean" class="label-14px">제15회 광주비엔날레에 대해</p>
        <p v-else class="label-14px">About 15th Gwangju Biennale</p>
      </div>
      <div class="overview-list scroll">
        <TransitionGroup name="banner">
          <div
            class="overview-item"
            v-for="overView in overViewListRef"
            :key="overView.id"
            @click="handleOverViewClick(overView.id)"
          >
            <img class="overview-image" :src="overView.image" alt="" />
            <div class="overview-text-container">
              <p class="overview-exhibition label-11px">{{ overView.exhibition }}</p>
              <p class="overview-composition body-14px">{{ overView.composition }}</p>
              <p class="overview-location label-11px">{{ overView.location }}</p>
            </div>
          </div>
        </TransitionGroup>
      </div>
    </section>
    <section class="home-content-container">
      <div class="content-list-title content-list-title-docent">
        <div class="title-image-container">
          <img class="content-list-title-icon" :src="HOME_GUIDE_ICON" alt="title-icon" />
        </div>
        <p v-if="isKorean" class="label-14px">
          {{ currentExhibitionLabelRef }}
          추천 도슨트
        </p>
        <p v-else class="label-14px">
          {{ currentExhibitionLabelRef }}
          Top docent
        </p>
      </div>
      <div class="content-list">
        <ContentCard v-for="content in displayContentListRef" :content="content" :key="content.id" />
      </div>
    </section>
    <BottomNavigation />
  </main>
</template>
<style scoped>
.home-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 2;
  background-color: var(--color-white);
}

.home-page {
  position: relative;
  width: 100%;
  height: calc(92 * var(--vh));
  overflow-y: scroll;
  top: 64px;
  background-color: var(--color-gray-10);
}

.logo-image {
  width: 28px;
  height: 28px;
}

.selected-language {
  background-color: var(--color-gray-10);
}

.home-banner-container {
  position: relative;
  width: 100%;
  height: 120px;
  margin-bottom: 8px;
}

.home-info-text-container {
  position: absolute;
  top: 50%;
  left: 30%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.home-overview-container {
  width: 100%;
}

.overview-list {
  width: 100%;
  height: auto;
  display: flex;
  overflow-x: scroll;
  padding: 8px 16px;
}

.home-content-container {
  width: 100%;
  padding-bottom: calc(10 * var(--vh));
}

.content-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
}

.selected-item {
  position: relative;
  bottom: 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 6px;
  border-radius: 4px 4px 0 0;
  z-index: 3;
  width: 135px;
}

.dropdown-container {
  z-index: 3;
}

.dropdown-list {
  position: relative;
  bottom: 7px;
  border: 1px solid var(--color-gray-20);
  border-radius: 4px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 10px 6px;
  background-color: var(--color-white);
  border-radius: 4px;
  width: 135px;
}

.dropdown-item-selected {
  background-color: var(--color-black);
  color: var(--color-white);
  transition: 0.5s background-color;
}

.dropdown-item-top {
  border-radius: 4px 4px 0 0;
}

.dropdown-item-bottom {
  border-radius: 0 0 4px 4px;
}

.empty-box {
  width: 16px;
  height: 16px;
}

.overview-item {
  min-width: 200px;
  height: 160px;
  border: 1px solid var(--color-gray-20);
  background-color: var(--color-white);
  border-radius: 4px;
  margin-right: 15px;
}

.overview-image {
  width: 100%;
  height: 50%;
  object-fit: cover;
  object-position: 10%;
  border-radius: 4px 4px 0 0;
}

.overview-text-container {
  height: 50%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10px;
}

.overview-exhibition {
  color: var(--color-gray-40);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 450;
}

.overview-composition {
  padding: 0 0 6px 0;
  overflow: hidden;
  width: 170px;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-black);
  font-weight: 450;
}

.overview-location {
  overflow: hidden;
  width: 170px;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-gray-50);
}

.content-list-title {
  display: flex;
  align-items: cetner;
  justify-content: cetner;
  gap: 8px;
  padding: 16px 16px 8px 16px;
}

.content-list-title-icon {
  width: 12px;
  height: 12px;
}

.title-image-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.2);
  z-index: 999;
}

.loading-image {
  width: 60px;
  height: 60px;
}

.language-button {
  position: relative;
}
.banner-image {
  width: 100%;
  height: 100%;
}
.exhibition-list {
  position: relative;
  height: 64px;
  display: flex;
  justify-items: center;
  align-items: center;
  gap: 3px;
}
.exhibition-button {
  color: var(--color-gray-40);
  padding: 0 6px 8px 6px;
  width: fit-content;
}
.exhibition-button-active {
  color: var(--color-black);
  padding: 0 6px 8px 6px;
}
.middle-bar {
  width: 1px;
  height: 12px;
  background-color: var(--color-gray-20);
}
.bottom-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 25%;
  height: 3px;
  border-radius: 4px;
  background-color: var(--color-black);
  transition: all 0.3s;
  transform: translateX(35%);
}

.bottom-bar-english {
  transform: translateX(30%);
}
.bottom-bar-move {
  transform: translateX(245%);
}
.bottom-bar-move-english {
  transform: translateX(235%);
}
.header-side {
  height: 100%;
  display: flex;
  align-items: center;
}
.header-left {
  justify-content: flex-start;
  padding: 12px 0 12px 12px;
}
.header-right {
  justify-content: flex-end;
  padding: 12px 12px 12px 0;
}
</style>
