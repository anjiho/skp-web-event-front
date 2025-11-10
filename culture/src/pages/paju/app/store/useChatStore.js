import { computed, ref } from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import { useLanguageStore } from './useLanguageStore';

export const prevChatList = JSON.parse(localStorage.getItem('chatList')) || [];
export const prevMainChatList = JSON.parse(localStorage.getItem('mainChatList')) || [];

export const useChatStore = defineStore('chatStore', () => {
  const { isKorean } = storeToRefs(useLanguageStore());
  const chatListElementRef = ref(null);
  const prevChatListRef = ref(Array.isArray(prevChatList) ? [...prevChatList] : []);
  const prevMainChatListRef = ref(Array.isArray(prevMainChatList) ? [...prevMainChatList] : []);

  const newChatListRef = ref([]);
  const newMainChatListRef = ref([]);
  const errorImageList = ref([]);

  const sendMessageElementRef = ref(null);
  const currentPlayChatIndexRef = ref(null);
  const currentPlayChatTypeRef = ref(null);

  const isGiftLoading = ref(false);

  const initMessage = computed(() => {
    return isKorean.value
      ? [
          `반가워요!
저는 평화누리 가이드입니다.

평화누리에서 다양한 컨텐츠를 즐기거나,
네컷일기를 만들어보세요.
먼저 임진각 소개 도슨트부터 시작해볼까요?`,
        ]
      : [
          `Hello! I'm your AI docent guide from Pyeonghwa-Nuri
Enjoy a variety of content at Pyeonghwa-Nuri, or create your own 'Four-Cut Diary.'`,
          `Shall we start with an introduction to Imjingak?"
`,
        ];
  });

  const createChat = ({ sendMessage, reciveMessage, reciver, content, imageList, contentId, chatType }) => {
    const id = newChatListRef.value.length + prevChatListRef.value.length;
    const chatInfo = {
      id,
      sendMessage,
      reciveMessage,
      reciver,
      content,
      imageList,
      contentId,
      chatType,
    };
    newChatListRef.value.push(chatInfo);
    currentPlayChatIndexRef.value = chatInfo.id - 1;
    currentPlayChatTypeRef.value = chatInfo.chatType;
  };
  const createMainChat = ({ sendMessage, reciveMessage, reciver, content, imageList, contentId, chatType }) => {
    const id = newMainChatListRef.value.length + prevMainChatListRef.value.length;
    const chatInfo = {
      id,
      sendMessage,
      reciveMessage,
      reciver,
      content,
      imageList,
      contentId,
      chatType,
    };

    newMainChatListRef.value.push(chatInfo);
    currentPlayChatIndexRef.value = chatInfo.id - 1;
    currentPlayChatTypeRef.value = chatInfo.chatType;
  };

  const scrollToBottomByChatList = ({ isSmooth }) => {
    if (chatListElementRef.value) {
      chatListElementRef.value.scrollTo({
        top: chatListElementRef.value.scrollHeight,
        behavior: isSmooth ? 'smooth' : 'auto',
      });
    }
  };

  const scrollToTopBySendMessage = () => {
    if (sendMessageElementRef.value) {
      sendMessageElementRef.value.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    }
  };

  return {
    prevChatListRef,
    prevMainChatListRef,
    newChatListRef,
    newMainChatListRef,
    chatListElementRef,
    sendMessageElementRef,
    errorImageList,
    createChat,
    createMainChat,
    scrollToBottomByChatList,
    scrollToTopBySendMessage,
    currentPlayChatIndexRef,
    currentPlayChatTypeRef,
    isGiftLoading,
    initMessage,
  };
});
