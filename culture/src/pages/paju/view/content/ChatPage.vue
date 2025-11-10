<script setup>
import { ref, onMounted, onBeforeUnmount, watchEffect, watch, defineProps, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useChatStore } from '../../app/store/useChatStore';
import { useCampContentStore } from '../../app/store/useCampContentStore';
import { useTemplateStore } from '../../app/store/useTemplateStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useAudioStore } from '../../shared/lib/useAudioStore';

import ChatItem from '../../features/content/ChatItem.vue';

import SpeakerButton from '../../shared/components/SpeakerButton.vue';
import ThreeCanvas from '../../shared/components/ThreeCanvas.vue';
import BikiProfile from '../../shared/icons/mainIcon/BikiProfile.vue';
import Button from '../../shared/components/Button.vue';
import BottomArrowIcon from '../../shared/icons/BottomArrowIcon.vue';
import LanguageButton from '../../shared/components/LanguageButton.vue';
import MainLoading from '../../shared/components/MainLoading.vue';
import DalsuProfile from '../../shared/icons/DalsuProfile.vue';

let scrollTimer;

const props = defineProps({
  id: { type: Number },
  QR: {
    type: String,
    default: 'n',
  },
});
const contentId = props.id;

const audioStore = useAudioStore();
const { getCampContentById } = useCampContentStore();
const { createChat, scrollToBottomByChatList, scrollToTopBySendMessage } = useChatStore();

const { isKorean } = storeToRefs(useLanguageStore());
const { isLoading: isSoundLoading } = storeToRefs(audioStore);
const { chatPageTemplate: template } = storeToRefs(useTemplateStore());
const { campIntroContentListRef } = storeToRefs(useCampContentStore());
const { prevChatListRef, newChatListRef, chatListElementRef } = storeToRefs(useChatStore());

const threeCanvasRef = ref(null);
const content = ref(null);
const docentCharacter = ref(localStorage.getItem('docentCharacter') || 'bear');

const threeCanvasModelId = computed(() => {
  return docentCharacter.value === 'bear' ? 'bearModel' : 'otterModel';
});
const docentProfile = computed(() => {
  return docentCharacter.value === 'bear' ? BikiProfile : DalsuProfile;
});
const docentName = computed(() => {
  return docentCharacter.value === 'bear' ? (isKorean.value ? '누리곰' : 'NuriGom') : isKorean.value ? '달수' : 'Dalsu';
});

const threeCanvasModelSize = computed(() => {
  return docentCharacter.value === 'bear' ? '1.4' : '1.2';
});

const isScrolling = ref(false);
const isChatShort = computed(() => {
  const chatListLength = prevChatListRef.value.length + newChatListRef.value.length;
  return chatListLength === 0;
});
const isBottom = ref(false);

const isDownButton = computed(() => {
  if (isChatShort.value) return false;
  if (!isBottom.value) return true;
  return false;
});

const getIsBottom = () => {
  const currentScroll = +(chatListElementRef.value.scrollTop + chatListElementRef.value.clientHeight).toFixed(0);
  const totalHeight = chatListElementRef.value.scrollHeight;
  const isBottom = totalHeight <= currentScroll + 3;
  return isBottom;
};

const setScrolling = () => {
  isScrolling.value = true;
  if (scrollTimer) clearTimeout(scrollTimer);

  scrollTimer = setTimeout(() => {
    isScrolling.value = false;
  }, 200);
};

const handleScrollBottomClick = () => {
  scrollToBottomByChatList({ isSmooth: true });
};

const handlePageScroll = () => {
  if (isScrolling.value) {
    isBottom.value = getIsBottom();
  }
  setScrolling();
};

watch(newChatListRef.value, (newChatList) => {
  const newChat = newChatList.at(-1);

  if (newChat) {
    if (newChat.chatType === 0) {
      const audioType = 'docent';
      threeCanvasRef.value.soundPlay(newChat.contentId, audioType);
    }
    if (newChat.chatType === 1) {
      threeCanvasRef.value.soundStop();
    }
  }
});
watch(isKorean, async () => {
  content.value = getCampContentById({ id: contentId });
  const newContentId = newChatListRef.value.at(-1)?.contentId;

  threeCanvasRef.value.soundStop();

  const checkSoundLoading = () => {
    return new Promise((resolve) => {
      const intervalId = setInterval(() => {
        if (!isSoundLoading.value) {
          resolve(intervalId);
        }
      }, 500);
    });
  };

  checkSoundLoading()
    .then((intervalId) => {
      clearInterval(intervalId);
      if (isChatShort.value) {
        const audioType = 'intro';
        if (threeCanvasRef.value) {
          threeCanvasRef.value.soundPlay(0, audioType);
        }
      } else {
        const audioType = 'docent';
        threeCanvasRef.value.soundPlay(newContentId, audioType);
      }
    })
    .catch((error) => {
      console.error(error);
    });
});
watchEffect(() => {
  if (prevChatListRef.value.length !== 0) {
    isChatShort.value = false;
    return;
  } else if (newChatListRef.value.length !== 0) {
    isChatShort.value = false;
    return;
  } else {
    isChatShort.value = true;
  }
});

onMounted(async () => {
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  if (props.QR === 'y' || props.QR === 'Y') {
    localStorage.removeItem('chatList');
    createChat({
      reciveMessage: {
        ko: [`반가워요! 저는 평화누리 가이드에요. 캠프그리브스 도슨트에 오신 여러분을 환영합니다.`],
        en: [`Hello! I'm a PeaceNuri guide. Welcome to Camp Grives Docent.`],
      },
      reciver: template.value.charName,
      content: getCampContentById({ id: props.id + 1 }),
    });

    await delay(300);
    scrollToTopBySendMessage();
  } else {
    content.value = getCampContentById({ id: contentId });
  }
  await delay(0);
  const chatListLength = prevChatListRef.value.length;
  if (chatListLength === 0 && props.QR === 'n') {
    isChatShort.value = true;
    isBottom.value = false;
    const audioType = 'intro';
    if (threeCanvasRef.value) {
      threeCanvasRef.value.soundPlay(0, audioType);
    }
  } else {
    scrollToBottomByChatList({ isSmooth: false });
  }
});
onBeforeUnmount(() => {
  clearTimeout(scrollTimer);
  if (newChatListRef.value.length > 0) {
    const chatList = JSON.stringify([...prevChatListRef.value, ...newChatListRef.value]);

    localStorage.setItem('chatList', chatList);

    prevChatListRef.value = [...prevChatListRef.value, ...newChatListRef.value];
    newChatListRef.value = [];
  }
});
</script>

<template>
  <main class="chat-page">
    <MainLoading v-show="isSoundLoading" />

    <header class="chat-header">
      <div class="chat-profile">
        <div class="chat-logo">
          <component :is="docentProfile" />
        </div>
        <p class="chat-name text-lg text-bold">{{ docentName }}</p>
      </div>
      <div class="chat-header-button-container">
        <SpeakerButton />
        <LanguageButton />
      </div>
    </header>
    <section
      @scroll="handlePageScroll"
      ref="chatListElementRef"
      class="content-list scroll"
      :class="isChatShort ? 'touch-none' : 'touch-y-active'"
    >
      <ChatItem
        v-if="props.QR == 'n'"
        :reciver="docentName"
        :recive-message="
          isKorean ? [...campIntroContentListRef[0].docent.ko] : [...campIntroContentListRef[0].docent.en]
        "
        :content="content"
        :isPrev="!isChatShort"
      />
      <ChatItem
        v-for="chat of prevChatListRef"
        :key="chat.id"
        :reciver="docentName"
        :reciveMessage="isKorean ? chat.reciveMessage?.ko : chat.reciveMessage?.en"
        :sendMessage="isKorean ? chat.sendMessage?.ko : chat.sendMessage?.en"
        :content="chat.content"
        :imageList="chat.imageList"
        :chatInfo="chat"
        :isPrev="true"
      />
      <ChatItem
        v-for="chat of newChatListRef"
        :key="chat.id"
        :reciver="docentName"
        :reciveMessage="isKorean ? chat.reciveMessage?.ko : chat.reciveMessage?.en"
        :sendMessage="isKorean ? chat.sendMessage?.ko : chat.sendMessage?.en"
        :content="chat.content"
        :imageList="chat.imageList"
        :chatInfo="chat"
        :isPrev="false"
      />
    </section>
    <Button
      v-show="isDownButton"
      class="down-botton"
      @click="handleScrollBottomClick"
      :icon="BottomArrowIcon"
      iconSize="icon-md"
    />
    <ThreeCanvas
      ref="threeCanvasRef"
      top="calc(80 * var(--vh))"
      left="82%"
      size-x="3.2"
      size-y="3.2"
      :model-id="threeCanvasModelId"
      :model-size="threeCanvasModelSize"
    />

    <img
      class="background-top"
      src="https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/CAMP_BACKGROUND_TOP.webp"
      alt=""
    />

    <img
      class="background-bottom"
      src="https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_RESOURCES/CAMP_BACKGROUND_BOTTOM.webp"
      alt=""
    />
  </main>
</template>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  padding-bottom: calc(8 * var(--vh));
  background-color: rgb(169, 240, 253);
  z-index: 1;
  touch-action: none;
}

.chat-header {
  width: 100%;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-white);
  padding: 16px;
  touch-action: none;
  z-index: 999;
}

.chat-header-button-container {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.chat-profile {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  z-index: 999;
}

.chat-logo {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  z-index: 999;
}

.content-list {
  min-width: 100%;
  height: calc(92 * var(--vh) - 52px);
  overflow-y: scroll;
  padding-bottom: 100px;
}

.down-botton {
  position: fixed;
  bottom: calc(10 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-white);
  border-radius: 50%;
  box-shadow: 0px 4px 20px rgba(225, 225, 225, 0.8);
  z-index: 3;
}
.background-top {
  position: absolute;
  top: 52px;
  left: 0;
  z-index: 0;
}
.background-bottom {
  position: absolute;
  bottom: calc(8 * var(--vh));
  left: 0;
  z-index: 0;
}
</style>
