<script setup>
import { nextTick, ref, watch, onMounted, defineProps } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';
import { storeToRefs } from 'pinia';
import { getPreviousRoute } from '../../router';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useExhibitionStore } from '../../app/store/useExhibitionStore';
import { useContentStore } from '../../app/store/useContentStore';
import ContentList from '../../features/content/components/ContentList.vue';
import Header from '../../entities/content/components/Header.vue';
import BottomNavigation from '../../entities/content/components/BottomNavigation.vue';
import Loading from '../../shared/components/Loading.vue';
import BottomArrowIcon from '../../shared/icons/BottomArrowIcon.vue';

import useKeyword from '../../shared/hooks/useKeyword';
import KeywordSelector from '../../shared/components/KeywordSelector.vue';
import ThreeCanvas from '../../shared/components/ThreeCanvas.vue';
import Button from '../../shared/components/Button.vue';
import { scrollToBottom, scrollToTop } from '../../shared/lib/scrollTo';

const props = defineProps({
  finishId: {
    type: String,
    required: false,
  },
});

let scrollTimer = null;
let initLoadingTimer = null;

const previousRoute = getPreviousRoute();
const threeCanvasRef = ref(null);

const isInitLoadingRef = ref(true);

const { isKorean } = storeToRefs(useLanguageStore());
const { exhibitionRef } = storeToRefs(useExhibitionStore());

const {
  getKeywordContentList,
  getKeywordsContentList,
  getExhibitionContentList,
  findContentById,
  setComplateId,
  filterUncomplateContentList,
} = useContentStore();

const chatRefList = ref(JSON.parse(localStorage.getItem('chatList')) || []);
const selectedKeywordListRef = ref(JSON.parse(localStorage.getItem('selectedKeywordList')) || []);
const groupSizes = [5, 5, 5, 6];
const { setSelectedKeyword, keywordGroupRef, getIsSelected, getKeywordName } = useKeyword({ groupSizes });
const exhibitionContentList = getExhibitionContentList({
  exhibition: exhibitionRef.value,
});

const onboardingKeywordContentList = getKeywordsContentList({
  contentListParam: filterUncomplateContentList({ contentListParam: exhibitionContentList }),
  keywordIdList: selectedKeywordListRef.value,
});
const firstRecommendGuideList = isKorean.value
  ? [
    '반가워요!',
    '저는 광주 비엔날레 2024의 가이드, 비키입니다.',
    '아래에서 키워드를 골라 관심있는 컨텐츠를 추천받으세요.',
  ]
  : [
    'Tap the floor to place the character. It will instantly guide you to a docent.',
    'Hello! I am Biki, your guide for the Gwangju Biennale 2024. Based on your selected keywords, I recommend the following artworks.',
  ];

const isKeywordSelector = ref(false);
const isChatScrollBottomRef = ref(false);
const isScrolling = ref(false);
const isInit = ref(true);
const isFirstScrollRef = ref(false);
const isTutorial = ref(true);
const isScrollCharacter = ref(true);

const closeKeywordSelector = () => {
  isKeywordSelector.value = false;
};
const openKeywordSelector = () => {
  isKeywordSelector.value = true;
};

const complateTutorial = () => {
  isTutorial.value = false;
};

const hideThreeCanvas = () => {
  isScrollCharacter.value = false;
};

const handleScrollBottomClick = () => {
  scrollToBottom({ className: 'chat-container' });
};

const handleKeywordClick = async (id) => {
  complateTutorial();
  setSelectedKeyword(id);
  const selectedKeywordName = getKeywordName(id);

  const selectedkeywordContentList = getKeywordContentList({ keywordId: id, contentListParam: exhibitionContentList });

  const keywordRecommendGuideList = isKorean.value
    ? [`선택하신 키워드에 맞춰 아래 작품을 추천드립니다.`]
    : [`Here is a list of recommended exhibition based `, `on the keywords you selected.`];

  const uncomplateContentList = filterUncomplateContentList({ contentListParam: selectedkeywordContentList });

  createChat({
    contentList: uncomplateContentList,
    guideList: keywordRecommendGuideList,
    keyword: selectedKeywordName,
  });
  closeKeywordSelector();

  await nextTick();
  scrollToBottom({ className: 'chat-container' });
};

const createChat = ({ contentList, guideList, keyword }) => {
  const newChat = {
    contentList,
    guideList,
    keyword: keyword ? keyword : null,
  };
  const copyChatList = [...chatRefList.value];
  copyChatList.push(newChat);
  chatRefList.value = [...copyChatList];
};

const handleChatContainerScroll = () => {
  const chatContainer = document.querySelector('.chat-container');
  if (!isFirstScrollRef.value) {
    isFirstScrollRef.value = true;
  }
  const currentScroll = chatContainer.scrollTop + chatContainer.clientHeight;
  const totalHeight = chatContainer.scrollHeight;
  if (isScrolling.value === false && totalHeight - currentScroll > 1) {
    isChatScrollBottomRef.value = false;
    isScrollCharacter.value = false;
  } else {
    isChatScrollBottomRef.value = true;
    isScrollCharacter.value = true;
  }
};

watch(chatRefList, async () => {
  await nextTick();
  isScrolling.value = true;

  if (scrollTimer) clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    isScrolling.value = false;
  }, 1000);
});

onMounted(async () => {
  const isFirstTime = localStorage.getItem('isFirstTime');

  if (previousRoute.name === 'Keyword') {
    if (initLoadingTimer) initLoadingTimer = null;
    initLoadingTimer = setTimeout(() => {
      isInitLoadingRef.value = false;
      if (threeCanvasRef.value && isFirstTime === 'true') {
        threeCanvasRef.value.soundPlay(0);
        localStorage.setItem('isFirstTime', false);
      }

      clearTimeout(initLoadingTimer);
    }, 4000);
  } else {
    if (threeCanvasRef.value && isFirstTime === 'true') {
      threeCanvasRef.value.soundPlay(0);
      setTimeout(() => {
        localStorage.setItem('isFirstTime', false);
      }, 0);
    }
    isInitLoadingRef.value = false;
  }
  const getIsPrevDocentComplate = () => {
    const finishId = +props.finishId || null;

    if (finishId) {
      const complateList = JSON.parse(localStorage.getItem('complateContentIdList')) || [];

      return !complateList.includes(+finishId);
    }

    return true;
  };

  const isComplate = getIsPrevDocentComplate();

  if (isComplate) {
    if (+props.finishId !== 0) {
      complateTutorial();
      if (threeCanvasRef.value) {
        threeCanvasRef.value.soundPlay(2);
      }

      const complateContent = findContentById({ contentId: +props.finishId });
      setComplateId({ contentId: props.finishId });
      const recommendContentList = getKeywordsContentList({
        contentListParam: exhibitionContentList,
        keywordIdList: complateContent.keywordIds,
      });
      const uncomplateContentList = filterUncomplateContentList({ contentListParam: recommendContentList });
      const recommendGuideList = isKorean.value
        ? [`도슨트를 완료하셨네요!`, '다른 작품도 둘러보세요.']
        : [`You have completed the contents!`, 'Please feel free to explore other works as well.'];

      createChat({
        contentList: uncomplateContentList,
        guideList: recommendGuideList,
        keyword: complateContent.title,
      });
    }
  }

  await nextTick();

  isScrolling.value = true;

  const chatContainer = document.querySelector('.chat-container');
  chatContainer.addEventListener('scroll', handleChatContainerScroll, { passive: true });
  const chatListInLocalStorage = JSON.parse(localStorage.getItem('chatList'));
  const isPrevChatList = chatListInLocalStorage?.length > 0 || false;
  if (isPrevChatList) {
    complateTutorial();
    scrollToBottom({ className: 'chat-container' });
  } else {
    scrollToTop({ className: 'chat-container' });
  }
  if (scrollTimer) clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    isScrolling.value = false;
    isInit.value = false;
  }, 550);
});
onBeforeRouteLeave(() => {
  const copyChatList = [...chatRefList.value];
  localStorage.setItem('chatList', JSON.stringify([...copyChatList]));
  const chatContainer = document.querySelector('.chat-container');
  chatContainer.removeEventListener('scroll', handleChatContainerScroll);
  clearTimeout(scrollTimer);
  clearTimeout(initLoadingTimer);
});

const setIsChatScrollBottom = async () => {
  await nextTick();
  setTimeout(() => {
    isChatScrollBottomRef.value = false;
    isScrollCharacter.value = false;
  }, 10);
};
</script>
<template>
  <main class="chat-page">
    <Loading v-if="isInitLoadingRef" />
    <Header />

    <div class="chat-container scroll" :class="[!isChatScrollBottomRef && 'chat-container-translate']">
      <ContentList :guide-list="firstRecommendGuideList" :content-list="onboardingKeywordContentList"
        :is-tutorial="isTutorial" :complate-tutorial="complateTutorial" :set-is-chat-scroll-bottom="hideThreeCanvas" />
      <ContentList v-for="(chat, index) of chatRefList" :content-list="chat.contentList" :guide-list="chat.guideList"
        :keyword="chat.keyword" :key="index" :set-is-chat-scroll-bottom="setIsChatScrollBottom" />
    </div>
    <TransitionGroup name="fade">
      <div v-show="isKeywordSelector" @click="closeKeywordSelector" class="keyword-selector-background"
        :key="'keyword-selector-background'">
        <KeywordSelector class="chat-keyword" :keyword-group-ref="keywordGroupRef"
          :handle-keyword-click="handleKeywordClick" :get-is-selected="getIsSelected" />
      </div>
      <section class="keyword-button-section" :key="'keyword-button-section'">
        <Button v-show="!isKeywordSelector" @click="openKeywordSelector" class="keyword-button black lg"
          :label="isKorean ? '키워드 선택' : 'Select Keyword'" />
      </section>
      <Button v-show="!isChatScrollBottomRef && !isScrollCharacter" class="down-botton" @click="handleScrollBottomClick"
        :icon="BottomArrowIcon" iconSize="icon-md" :key="'down-botton'" />
    </TransitionGroup>
    <ThreeCanvas ref="threeCanvasRef" v-show="isScrollCharacter && !isKeywordSelector" top="calc(67 * var(--vh))"
      left="50%" size-x="2" size-y="2" />

    <BottomNavigation />
  </main>
</template>
<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 100%;
  height: calc(100 * var(--vh));
  background-color: var(--color-gray-10);
  touch-action: none;
}

.chat-container {
  position: fixed;
  top: 50px;
  width: 100%;
  height: calc(85 * var(--vh));
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  touch-action: pan-y;
  padding: 0 0 16px 0;
  transition: all 0.6s;
  transform: translateY(-200px);
}

.chat-container-init {
  top: 250px;
  height: calc(60 * var(--vh));
}

.chat-container-translate {
  transform: translateY(12px);
}

.keyword-selector-background {
  position: fixed;
  width: 100vw;
  height: calc(100 * var(--vh));
  z-index: 8;
}

.chat-keyword {
  position: fixed;
  bottom: calc(8 * var(--vh));
  width: 100%;
  padding: 16px;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0%, #f3f3f3 100%);
  z-index: 9;
}

.keyword-button-section {
  position: fixed;
  bottom: calc(8 * var(--vh));
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px 16px 16px;
  background: linear-gradient(0deg, rgba(255, 255, 255, 0.3) 0%, #f3f3f3 100%);
  z-index: 2;
}

.keyword-button {
  width: 100%;
  height: 56px;
  font-size: 16px;
}

.down-botton {
  position: fixed;
  bottom: calc(20 * var(--vh));
  right: 5%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-white);
  border-radius: 50%;
  box-shadow: 0px 4px 20px rgba(225, 225, 225, 0.8);
}
</style>
