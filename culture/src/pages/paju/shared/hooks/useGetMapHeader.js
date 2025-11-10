import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

import FirstIcon from '../icons/mainIcon/FirstIcon.vue';
import SecondIcon from '../icons/mainIcon/SecondIcon.vue';

const useGetMapHeader = () => {
  const { isKorean } = storeToRefs(useLanguageStore());

  const MAIN_MAP_TAG_LIST = [
    {
      id: 0,
      label: isKorean.value ? '전체' : 'All',
      category: 0,
      icon: null,
    },
    {
      id: 1,
      label: isKorean.value ? 'AI 도슨트' : 'AI Docent',
      category: 1,
      icon: FirstIcon,
    },
    {
      id: 2,
      label: isKorean.value ? '미니게임' : 'Game',
      category: 2,
      icon: SecondIcon,
    },
  ];
  const currentHeader = MAIN_MAP_TAG_LIST;

  return {
    currentHeader,
  };
};

export default useGetMapHeader;
