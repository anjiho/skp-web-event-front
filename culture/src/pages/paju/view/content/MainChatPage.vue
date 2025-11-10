<script setup>
import { ref, onMounted, onBeforeUnmount, watchEffect, defineProps, computed, watch, nextTick } from 'vue';
import { storeToRefs } from 'pinia';

import { useChatStore } from '../../app/store/useChatStore';
import { useMainContentStore } from '../../app/store/useMainContentStore';
import { useGameStore } from '../../app/store/useGameStore';
import { useLanguageStore } from '../../app/store/useLanguageStore';

import ChatItem from '../../features/content/ChatItem.vue';

import SpeakerButton from '../../shared/components/SpeakerButton.vue';
import BikiProfile from '../../shared/icons/mainIcon/BikiProfile.vue';
import Button from '../../shared/components/Button.vue';
import BottomArrowIcon from '../../shared/icons/BottomArrowIcon.vue';
import LanguageButton from '../../shared/components/LanguageButton.vue';
import { getPreviousRoute } from '../../router';
import axios from 'axios';
import DalsuProfile from '../../shared/icons/DalsuProfile.vue';
import ThreeCanvas from '../../shared/components/ThreeCanvas.vue';
import MainLoading from '../../shared/components/MainLoading.vue';

const isLoading = ref(true);

const threeCanvasRef = ref(null);

const threeCanvasModelId = computed(() => {
  return docentCharacter.value === 'bear' ? 'bearModel' : 'otterModel';
});

const threeCanvasModelSize = computed(() => {
  return docentCharacter.value === 'bear' ? '1.4' : '1.2';
});

const API_URL = 'https://api.stability.ai/v2beta/stable-image/generate/ultra';
const STABILITY_API_KEY = 'sk-cD8t0xqaanFuazdUufkpiFTw4yGxjS6QU8oNs5z3shUzMJnN';

const docentCharacter = ref(localStorage.getItem('docentCharacter') || 'bear');

const docentKoreaName = computed(() => {
  return docentCharacter.value === 'bear' ? '누리곰' : '달수';
});

const docentEnglishName = computed(() => {
  return docentCharacter.value === 'bear' ? 'Nurigom' : 'Dalsu';
});

const docentName = computed(() => {
  return docentCharacter.value === 'bear' ? (isKorean.value ? '누리곰' : 'NuriGom') : isKorean.value ? '달수' : 'Dalsu';
});

const docentProfile = computed(() => {
  return docentCharacter.value === 'bear' ? BikiProfile : DalsuProfile;
});

let scrollTimer;

const props = defineProps({
  incompleteId: {
    type: Number,
  },
  completeId: {
    type: Number,
  },
  QR: {
    type: String,
    default: 'n',
  },
});
const prevRouteName = getPreviousRoute().name;

const { getMainContentById, getRandomMainContent, isDocentAllClear } = useMainContentStore();
const { createMainChat, scrollToBottomByChatList } = useChatStore();
const { getGameById, getRandomGame, wishImageUrl, stoneScore, bellScore, isGameAllClear } = useGameStore();

const { isKorean } = storeToRefs(useLanguageStore());

const { prevMainChatListRef, newMainChatListRef, chatListElementRef, initMessage, isGiftLoading } = storeToRefs(
  useChatStore()
);

const isScrolling = ref(false);
const isChatShort = computed(() => {
  const chatListLength = prevMainChatListRef.value.length + newMainChatListRef.value.length;
  return chatListLength === 0;
});
const isBottom = ref(false);

const imageUrl = ref('');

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

watchEffect(() => {
  if (prevMainChatListRef.value.length !== 0) {
    isChatShort.value = false;
    return;
  } else if (newMainChatListRef.value.length !== 0) {
    isChatShort.value = false;
    return;
  } else {
    isChatShort.value = true;
  }
});

watch(isKorean, async () => {
  threeCanvasRef.value.soundStop();

  if (isChatShort.value) {
    const audioType = 'intro';
    if (threeCanvasRef.value) {
      threeCanvasRef.value.soundPlay(1, audioType);
    }
  }
});

onMounted(async () => {
  isLoading.value = true;

  await nextTick();

  if (prevMainChatListRef.value.length === 0 && props.QR === 'n') {
    isChatShort.value = true;
    isBottom.value = false;
    isLoading.value = false;

    if (threeCanvasRef.value) {
      threeCanvasRef.value.soundPlay(1, 'intro');
    }
  } else {
    isLoading.value = false;
    isBottom.value = true;
    scrollToBottomByChatList({ isSmooth: false });
  }
  let isGifted = JSON.parse(localStorage.getItem('isGifted')) || false;
  const completeLength = JSON.parse(localStorage.getItem('contentClearArray'))?.length || null;

  if (completeLength === 4 && !isGifted) {
    createMainChat({
      reciver: { ko: docentKoreaName, en: docentEnglishName },
      reciveMessage: {
        ko: [`4개의 컨텐츠를 완료하셨군요!`, `오늘의 추억을 네컷 일기로 만들어줄게요.`, `잠시만 기다려주세요.`],
        en: [
          `You've completed 4 pieces of content!`,
          `I'll make today's memories into a four-panel diary.`,
          `Please wait a moment.`,
        ],
      },
    });
    isGiftLoading.value = true;

    const myCharacter = ref(localStorage.getItem('myCharacter') || 'bearBlue');
    const docentCharacter = ref(localStorage.getItem('docentCharacter') || 'bear');

    const contentSentences = {
      wish: 'Today, I thought of something I miss and drew it.',
      quote: 'Today, I met a dove of peace and received a message of a peaceful quote.',
      stone: 'Today, I collected stones and built a wishing stone tower.',
      bell: 'Today, I rang the bell of peace to convey the sound of peace.',
      pinWheel: 'Today, I decorated and played with a pinwheel by spinning it.',
      docent1: 'Today, I visited Imjingak.',
      docent2: 'Today, I visited Camp Greaves.',
      docent3: 'Today, I visited the additional open area of Camp Greaves.',
      docent4: 'Today, I visited Peace Nuri Park.',
      docent5: 'Today, I visited Supul Nuri and the campground.',
    };

    const contentClearArray = JSON.parse(localStorage.getItem('contentClearArray')) || [];

    const sentences = contentClearArray.map((contentID) => contentSentences[contentID] || '');

    const positions = ['Upper Left', 'Upper Right', 'Lower Left', 'Lower Right'];

    const animalMatch = myCharacter.value.match(/(bear|cat|rabbit)/i);
    const colorMatch = myCharacter.value.match(/(Blue|Green|Yellow|Red)$/i);

    let animalDesc = '';
    let colorDesc = '';

    if (animalMatch) {
      switch (animalMatch[1].toLowerCase()) {
        case 'bear':
          animalDesc = 'a child with bear ears';
          break;
        case 'cat':
          animalDesc = 'a child with cat ears';
          break;
        case 'rabbit':
          animalDesc = 'a child with rabbit ears';
          break;
      }
    }

    if (colorMatch) {
      switch (colorMatch[0]) {
        case 'Blue':
          colorDesc = 'in blue clothes';
          break;
        case 'Green':
          colorDesc = 'in green clothes';
          break;
        case 'Yellow':
          colorDesc = 'in yellow clothes';
          break;
        case 'Red':
          colorDesc = 'in red clothes';
          break;
      }
    }

    let docentDesc = '';
    switch (docentCharacter.value) {
      case 'bear':
        docentDesc = 'a bear';
        break;
      case 'otter':
        docentDesc = 'an otter';
        break;
    }

    let description = `Please draw a 4-panel comic featuring ${animalDesc} ${colorDesc} appearing with ${docentDesc}.`;

    let characterDescription = description.trim();

    let prompt =
      characterDescription +
      '.\n' +
      sentences.map((sentence, index) => `${index + 1}cut - ${sentence} ${positions[index]}`).join(',\n');

    prompt +=
      '.\nPlease draw a 4-panel comic in a 1:1 ratio with the characters remaining the same.\nThere should be no text in the drawing.';
    console.log(prompt);
    try {
      const payload = {
        prompt: prompt,
        output_format: 'jpeg',
      };
      const formData = new FormData();
      for (const key in payload) {
        formData.append(key, payload[key]);
      }

      const response = await axios.post(API_URL, formData, {
        validateStatus: undefined,
        responseType: 'arraybuffer',
        headers: {
          Authorization: `Bearer ${STABILITY_API_KEY}`,
          Accept: 'image/*',
          ...formData.getHeaders?.(),
        },
      });

      if (response.status === 200) {
        imageUrl.value = URL.createObjectURL(new Blob([response.data], { type: 'image/jpeg' }));
        isGiftLoading.value = false;
      } else {
        throw new Error(`${response.status}: ${response.data.toString()}`);
      }

      createMainChat({
        reciveMessage: {
          ko: [`드디어 완성했어요!`],
          en: [`Finally completed!`],
        },
        imageList: [imageUrl.value],
      });

      isGifted = true;
      localStorage.setItem('isGifted', JSON.stringify(isGifted));
    } catch (err) {
      console.error('이미지 생성 오류:', err);
    } finally {
      isGiftLoading.value = false;
    }
    return;
  }

  if (props.QR === 'y' || props.QR === 'Y') {
    localStorage.removeItem('chatList');
    createMainChat({
      reciver: { ko: docentKoreaName, en: docentEnglishName },
      reciveMessage: {
        ko: [`반가워요! 저는 평화누리 가이드에요. 캠프그리브스 도슨트에 오신 여러분을 환영합니다.`],
        en: [`nice to meet you! Hello, this is PyeonghwaNuri Guide. Linux people cheered the Camp Greaves docents.`],
      },
      content: getMainContentById({ id: props.incompleteId + 1 }),
    });
  } else {
    const getIsGame = () => {
      return ['Stone', 'Quote', 'Wish', 'Bell', 'PinWheel'].includes(prevRouteName);
    };
    const isGame = getIsGame();

    if (props.completeId || props.completeId === 0) {
      if (prevRouteName === 'Docent') {
        if (isDocentAllClear) {
          createMainChat({
            reciver: { ko: docentKoreaName, en: docentEnglishName },
            reciveMessage: {
              ko: [`축하드립니다!`, `평화누리의 모든 도슨트 컨텐츠를 완료했어요!`],
              en: [`Congratulations!`, `You have completed all of PyeonghwaNuri’s docent content!`],
            },
          });

          if (!isGameAllClear) {
            const randomGame = getRandomGame();
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [`축하드립니다!`, `평화누리의 모든 도슨트 컨텐츠를 완료했어요!`, `이제 미니 게임을 해보세요!`],
                en: [
                  `Congratulations!`,
                  `You have completed all of PyeonghwaNuri's docent content!`,
                  `Now try the mini game!`,
                ],
              },
              content: randomGame,
            });
          }

          return;
        }
        const complateDocent = getMainContentById({ id: props.completeId });
        const randomDocent = getRandomMainContent();

        if (complateDocent) {
          createMainChat({
            reciver: { ko: docentKoreaName, en: docentEnglishName },
            reciveMessage: {
              ko: [`${complateDocent.title}를 완료했어요!`, `다른 컨텐츠도 둘러보세요.`],
              en: [`${complateDocent.enTitle} Completed!`, `Check out our other content.`],
            },
            content: randomDocent,
          });
        }
      } else if (isGame) {
        if (isGameAllClear) {
          createMainChat({
            reciver: { ko: docentKoreaName, en: docentEnglishName },
            reciveMessage: {
              ko: [`축하드립니다!`, `평화누리의 모든 미니게임 컨텐츠를 완료했어요!`],
              en: [`Congratulations!`, `You have completed all of PyeonghwaNuri's mini game content!`],
            },
          });
          if (!isDocentAllClear) {
            const randomDocent = getRandomMainContent();
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [
                  `축하드립니다!`,
                  `평화누리의 모든 미니 게임 컨텐츠를 완료했어요!`,
                  `평화누리 도슨트 컨텐츠도 해보세요.`,
                ],
                en: [
                  `Congratulations!`,
                  `You have completed all of PyeonghwaNuri's mini game content!`,
                  `Try the PyeonghwaNuri docent content as well.`,
                ],
              },
              content: randomDocent,
            });
          }

          return;
        }
        const complateGame = getGameById({ id: props.completeId });
        const randomGame = getRandomGame();

        if (complateGame) {
          if (prevRouteName === 'Quote') {
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [`${complateGame.title} 미니 게임을 완료했어요!`, `다른 컨텐츠도 둘러보세요.`],
                en: [`${complateGame.enTitle} You completed the mini-game!`, `Check out our other content.`],
              },
              content: randomGame,
            });
          } else if (prevRouteName === 'Wish') {
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [`${complateGame.title} 미니 게임을 완료했어요!`, `다른 컨텐츠도 둘러보세요.`],
                en: [`${complateGame.enTitle} You completed the mini-game!`, `Check out our other content.`],
              },
              content: randomGame,
              imageList: [wishImageUrl],
            });
          } else if (prevRouteName === 'Stone') {
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [
                  `${complateGame.title} 미니 게임을 완료했어요!`,
                  `${stoneScore}층 돌탑을 쌓으셨군요!`,
                  `다른 컨텐츠도 둘러보세요.`,
                ],
                en: [
                  `${complateGame.enTitle} You completed the mini-game!`,
                  `You've built a ${stoneScore} floor stone tower!`,
                  `Check out our other content.`,
                ],
              },
              content: randomGame,
            });
          } else if (prevRouteName === 'Bell') {
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [
                  `${complateGame.title} 미니 게임을 완료했어요!`,
                  `${bellScore}점을 맞으셨네요!`,
                  `다른 컨텐츠도 둘러보세요.`,
                ],
                en: [
                  `${complateGame.enTitle} You completed the mini-game!`,
                  `You scored ${bellScore} points!`,
                  `Check out our other content.`,
                ],
              },
              content: randomGame,
            });
          } else {
            createMainChat({
              reciver: { ko: docentKoreaName, en: docentEnglishName },
              reciveMessage: {
                ko: [`${complateGame.title} 미니 게임을 완료했어요!`, `다른 컨텐츠도 둘러보세요.`],
                en: [`${complateGame.enTitle} You completed the mini-game!`, `Check out our other content.`],
              },
              content: randomGame,
            });
          }
        }
      }
    } else if (props.incompleteId) {
      if (prevRouteName === 'Docent') {
        const complateDocent = getMainContentById({ id: props.incompleteId });
        const randomDocent = getRandomMainContent();
        createMainChat({
          reciver: { ko: docentKoreaName, en: docentEnglishName },
          reciveMessage: {
            ko: [`${complateDocent.title}가 완료되지 않았어요.`, `다른 컨텐츠를 둘러보실래요?`],
            en: [`${complateDocent.enTitle} has not been completed.`, `Would you like to explore other content?`],
          },
          content: randomDocent,
        });
      } else if (isGame) {
        const complateGame = getGameById({ id: props.incompleteId });
        const randomGame = getRandomGame();

        createMainChat({
          reciver: { ko: docentKoreaName, en: docentEnglishName },
          reciveMessage: {
            ko: [`${complateGame.title} 미니 게임이 완료되지 않았어요.`, `다른 컨텐츠를 둘러보실래요?`],
            en: [
              `${complateGame.enTitle} The mini game has not been completed.`,
              `Would you like to explore other content?`,
            ],
          },
          content: randomGame,
        });
      }
    }
  }
});
onBeforeUnmount(() => {
  clearTimeout(scrollTimer);
  if (newMainChatListRef.value.length > 0) {
    const mainChatList = JSON.stringify([...prevMainChatListRef.value, ...newMainChatListRef.value]);

    localStorage.setItem('mainChatList', mainChatList);

    prevMainChatListRef.value = [...prevMainChatListRef.value, ...newMainChatListRef.value];
    newMainChatListRef.value = [];
  }
});
</script>

<template>
  <main class="chat-page">
    <MainLoading v-if="isLoading" />
    <header class="chat-header">
      <div class="chat-profile">
        <div class="chat-logo">
          <component :is="docentProfile" />
        </div>
        <p class="chat-name bold-18px">{{ docentName }}</p>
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
        :recive-message="initMessage"
        :content="getMainContentById({ id: 1 })"
        :isPrev="!isChatShort"
      />
      <ChatItem
        v-for="chat of prevMainChatListRef"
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
        v-for="chat of newMainChatListRef"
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
      top="calc(82 * var(--vh))"
      left="85%"
      size-x="3.2"
      size-y="3.2"
      :model-id="threeCanvasModelId"
      :model-size="threeCanvasModelSize"
    />
  </main>
</template>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  padding-bottom: calc(8 * var(--vh));
  background-color: var(--color-light-30);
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
}

.chat-profile {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.chat-logo {
  width: 28px;
  height: 28px;
  border-radius: 50%;
}

.content-list {
  width: 100%;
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
</style>
