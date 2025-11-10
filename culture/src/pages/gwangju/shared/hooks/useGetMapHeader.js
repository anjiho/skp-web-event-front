import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useExhibitionStore } from '../../app/store/useExhibitionStore';

import FirstIcon from '../icons/mainIcon/FirstIcon.vue';
import FiveIcon from '../icons/mainIcon/FiveIcon.vue';
import FourIcon from '../icons/mainIcon/FourIcon.vue';
import SecondIcon from '../icons/mainIcon/SecondIcon.vue';
import ThirdIcon from '../icons/mainIcon/ThirdIcon.vue';
import YangnimIcon from '../icons/mainIcon/YangnimIcon.vue';
import AmericaIcon from '../icons/pavilonIcon/AmericaIcon.vue';
import AfricaIcon from '../icons/pavilonIcon/AfricaIcon.vue';
import EuropeIcon from '../icons/pavilonIcon/EuropeIcon.vue';
import AsiaIcon from '../icons/pavilonIcon/AsiaIcon.vue';
import OceaniaIcon from '../icons/pavilonIcon/OceaniaIcon.vue';

const useGetMapHeader = () => {
  const { isKorean } = storeToRefs(useLanguageStore());
  const { exhibitionRef } = storeToRefs(useExhibitionStore());

  const MAIN_MAP_TAG_LIST = [
    {
      id: 0,
      label: isKorean.value ? '전체' : 'All',
      location: '전체',
      icon: null,
    },
    {
      id: 1,
      label: 'GALLERY 1',
      location: 'GALLERY 1',
      icon: FirstIcon,
    },
    {
      id: 2,
      label: 'GALLERY 2',
      location: 'GALLERY 2',
      icon: SecondIcon,
    },
    {
      id: 3,
      label: 'GALLERY 3',
      location: 'GALLERY 3',
      icon: ThirdIcon,
    },
    {
      id: 4,
      label: 'GALLERY 4',
      location: 'GALLERY 4',
      icon: FourIcon,
    },
    {
      id: 5,
      label: 'GALLERY 5',
      location: 'GALLERY 5',
      icon: FiveIcon,
    },
    {
      id: 6,
      label: isKorean.value ? '양림' : 'Yangnim',
      location: 'Yangnim',
      icon: YangnimIcon,
    },
  ];
  const PAVILION_MAP_TAG_LIST = [
    {
      id: 0,
      label: isKorean.value ? '전체' : 'All',
      location: '전체',
      icon: null,
    },
    {
      id: 1,
      label: isKorean.value ? '아메리카' : 'America',
      location: 'America',
      icon: AmericaIcon,
    },
    {
      id: 2,
      label: isKorean.value ? '아프리카' : 'Africa',
      location: 'Africa',
      icon: AfricaIcon,
    },
    {
      id: 3,
      label: isKorean.value ? '유럽' : 'Europe',
      location: 'Europe',
      icon: EuropeIcon,
    },
    {
      id: 4,
      label: isKorean.value ? '아시아' : 'Asia',
      location: 'Asia',
      icon: AsiaIcon,
    },
    {
      id: 5,
      label: isKorean.value ? '오세아니아' : 'Oceania',
      location: 'Oceania',
      icon: OceaniaIcon,
    },
  ];

  const currentHeader = exhibitionRef.value === 'main' ? MAIN_MAP_TAG_LIST : PAVILION_MAP_TAG_LIST;

  return {
    currentHeader,
  };
};

export default useGetMapHeader;
