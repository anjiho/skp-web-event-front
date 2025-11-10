import { computed, ref } from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import { useLanguageStore } from './useLanguageStore';
export const useGameStore = defineStore('game', () => {
  const { isKorean } = storeToRefs(useLanguageStore());
  const complateGameContentListRef = ref(JSON.parse(localStorage.getItem('complateGameContentList')) || []);

  const isGameAllClear = computed(() => {
    return complateGameContentListRef.value.length === gameListRef.value.length;
  });

  const currentPinWheelRef = ref(null);
  const stoneCount = ref(0);
  const stoneScore = ref(0);
  const wishImageUrl = ref(null);
  const bellScore = ref(0);

  const gameListRef = computed(() => {
    const gameList = [
      {
        id: 0,
        contentType: 2,
        path: 'wish/1',
        title: isKorean.value ? '소원을 말해봐' : 'Make a Wish',
        enTitle: 'Make a Wish',
        char: 'Red',
        latLng: { lat: 37.889688, lng: 126.739669 },
        image: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/WISH_BACKGROUND.webp',
        text: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/WISH_TEXT.webp',
        location: '망배단',
      },
      {
        id: 1,
        contentType: 2,
        path: 'quote/1',
        title: isKorean.value ? '오늘의 평화 명언' : 'Quote of the Day',
        enTitle: 'Quote of the Day',
        char: 'Red',
        latLng: { lat: 37.895396, lng: 126.747302 },
        image: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/QUOTE_BACKGROUND.webp',
        text: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/QUOTE_TEXT.webp',
        location: '평화누리 캠핑장',
      },
      {
        id: 2,
        contentType: 2,
        path: 'bell/1',
        title: isKorean.value ? '평화 종이 땡땡땡' : 'Ring the Peace Bell',
        enTitle: 'Ring the Peace Bell',
        char: 'Green',
        latLng: { lat: 37.890573, lng: 126.739602 },
        image: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/BELL_BACKGROUND.webp',
        text: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/BELL_TEXT.webp',
        location: '평화의종',
      },
      {
        id: 3,
        contentType: 2,
        path: 'pinwheel/1',
        char: 'Blue',
        title: isKorean.value ? '바람 한조각' : 'A Piece of Wind',
        enTitle: 'A Piece of Wind',
        latLng: { lat: 37.893195, lng: 126.743546 },
        image: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/PINWHEEL_BACKGROUND.webp',
        text: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/PINWHEEL_TEXT.webp',
        location: '바람의 언덕',
      },
      {
        id: 4,
        contentType: 2,
        path: 'stone/1',
        char: 'Yellow',
        title: isKorean.value ? '평화의 돌탑쌓기' : 'Stack the Stones of Peace',
        enTitle: 'Stack the Stones of Peace',
        latLng: { lat: 37.890996, lng: 126.743601 },
        image: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/STONE_BACKGROUND.webp',
        text: 'https://paju.s3.ap-northeast-2.amazonaws.com/GAME/CARD/STONE_TEXT.webp',
        location: '통일기원돌무지',
      },
    ];
    return gameList;
    // return gameList.filter((game) => !(isIos && game.id === 4));
  });

  const getGameById = ({ id }) => {
    return gameListRef.value.find((game) => game.id === id);
  };

  const addGameToCompleted = ({ id }) => {
    if (!complateGameContentListRef.value.includes(id)) {
      complateGameContentListRef.value.push(id);

      localStorage.setItem('complateGameContentList', JSON.stringify(complateGameContentListRef.value));
    }
  };

  const getRandomGame = () => {
    const completedIds = complateGameContentListRef.value;

    const incompleteContentList = gameListRef.value.filter((content) => !completedIds.includes(content.id));

    if (incompleteContentList.length > 0) {
      const randomIndex = Math.floor(Math.random() * incompleteContentList.length);
      return incompleteContentList[randomIndex];
    } else {
      return null;
    }
  };

  const setWishImage = ({ imageUrl }) => {
    wishImageUrl.value = imageUrl;
  };
  return {
    gameListRef,
    currentPinWheelRef,
    stoneCount,
    stoneScore,
    complateGameContentListRef,
    wishImageUrl,
    bellScore,
    isGameAllClear,
    getGameById,
    addGameToCompleted,
    getRandomGame,
    setWishImage,
  };
});
