import { computed ,ref} from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import { useLanguageStore } from './useLanguageStore';

export const useTemplateStore = defineStore('template', () => {
  const { isKorean } = storeToRefs(useLanguageStore());

  const docentCharacter = ref(localStorage.getItem('docentCharacter') || 'bear');

const docentKoreaName = computed(() => {
  return docentCharacter.value === 'bear' ? '누리곰' : '달수';
});

const docentEnglishName = computed(() => {
  return docentCharacter.value === 'bear' ? 'Nurigom' : 'Dalsu';
});

const charName = computed(() => (isKorean.value ? docentKoreaName : docentEnglishName));
  const chatPageTemplate = computed(() => ({
    charName: isKorean.value ? docentKoreaName : docentEnglishName,
    firstMessage: isKorean.value
      ? [
          `반가워요!
    저는 평화누리 가이드에요.`,
          `평화누리의 컨텐츠를 완료하면 씨드를 받을 수 있어요.
    씨드로 상점에서 쿠폰을 사거나,
    네컷일기를 만들어보세요.
    먼저 첫번째 컨텐츠부터 시작해볼까요?`,
        ]
      : ['hello!'],
  }));

  const homePageTemplte = computed(() => ({
    headerLabel: isKorean.value ? '평화누리' : 'Pyeonghwa Nuri',
    onboarding: isKorean.value
      ? `임진각 평화누리는 경기도의 최북단에 위치한
대평원입니다. 이 곳은 북한과 맞닿은 최전선이기도 합니다.`
      : `Imjingak Pyeonghwa Nuri is a vast plain located in the northernmost part of Gyeonggi Province. It also serves as the frontline bordering North Korea.`,
    contentHeader: isKorean.value ? '✨ 임진각 평화누리를 좀 더 알아볼까요?' : '✨ Learn More About Imjingak',
  }));

  return { chatPageTemplate, homePageTemplte, charName };
});
