import { computed, ref, watch } from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import { useLanguageStore } from './useLanguageStore';

import { CONTENT_LIST_KO } from '@/assets/constants/CONTENT_LIST_KO';
import { CONTENT_LIST_EN } from '@/assets/constants/CONTENT_LIST_EN';

let loadingTimer;

export const useContentStore = defineStore('content', () => {
  const { languageRef } = storeToRefs(useLanguageStore());
  const contentListRef = ref(languageRef.value === 'ko' ? CONTENT_LIST_KO.dataList : CONTENT_LIST_EN.dataList);
  const complateContentIdListRef = ref(JSON.parse(localStorage.getItem('complateContentIdList')) || []);
  const selectedContentRef = ref([]);

  const detailedLocationRef = ref('전체');
  const isTagging = computed(() => detailedLocationRef.value !== '전체');
  const isContentLoading = ref(false);

  const setComplateId = ({ contentId }) => {
    const copyList = [...complateContentIdListRef.value];
    copyList.push(+contentId);
    complateContentIdListRef.value = [...copyList];
    localStorage.setItem('complateContentIdList', JSON.stringify(complateContentIdListRef.value));
  };

  const findIsComplate = ({ contentId }) => {
    return complateContentIdListRef.value.some((id) => id === contentId);
  };

  const filterUncomplateContentList = ({ contentListParam }) => {
    const complateContentIdList = JSON.parse(localStorage.getItem('complateContentIdList')) || [];
    if (complateContentIdList.length === 0) {
      return contentListParam;
    }

    const uncomplateContentList = contentListParam.filter((content) => !complateContentIdList.includes(content.id));

    return uncomplateContentList;
  };

  const findContentById = ({ contentId }) => {
    const content = contentListRef.value.find((content) => content.id === contentId);
    if (content) return content;
    return null;
  };

  const getExhibitionContentList = ({ exhibition }) => {
    const exhibitionK = exhibition === 'main' ? '본전시' : '파빌리온';
    const contentList = contentListRef.value.filter((content) => content.exhibition === exhibitionK);
    contentList.pop();
    return contentList;
  };

  const getContentListByPavilionLocation = ({ detailLocation, contentListParam }) => {
    const filteredContentList = contentListParam.filter((content) => {
      return content.detailedLocation === detailLocation;
    });

    return filteredContentList;
  };

  const getContentExhibitionType = ({ contentId }) => {
    if (contentId === 112 || contentId === 182) {
      return 'main';
    } else if (contentId < 73) {
      return 'main';
    } else {
      return 'pavilion';
    }
  };

  const getYangnimContentList = () => {
    const contentList = contentListRef.value.filter((content) => content.detailedLocation === 'Yangnim');
    return contentList;
  };

  const getSameAdressContentList = ({ address, contentListParam }) => {
    const contentList = contentListParam.filter((content) => content.address === address);

    return contentList;
  };

  const setSelectedContent = ({ contentList }) => {
    selectedContentRef.value = [...contentList];
  };
  const clearSelectedContent = () => {
    selectedContentRef.value = [];
  };

  const getSelectedContent = () => {
    if (selectedContentRef.value) {
      return selectedContentRef;
    } else {
      return null;
    }
  };

  const getKeywordsContentList = ({ keywordIdList, contentListParam }) => {
    if (!keywordIdList) return null;

    const contentList = [];
    for (const content of contentListParam) {
      const contentKeywordList = content.keywordIds;
      for (const contentKeyword of contentKeywordList) {
        const isMatchContent = keywordIdList.includes(contentKeyword);
        if (isMatchContent) {
          contentList.push(content);
          break;
        }
      }
    }

    return contentList;
  };

  const getKeywordContentList = ({ keywordId, contentListParam }) => {
    const contentList = [];
    for (const content of contentListParam) {
      const { keywordIds: contentKeywordIdList } = content;
      const isContentMatch = contentKeywordIdList.includes(keywordId);
      if (isContentMatch) {
        contentList.push(content);
      }
    }
    return contentList;
  };

  const getLocationContentList = ({ contentListParam, detailedLocation }) => {
    if (detailedLocation === '전체') return contentListParam;
    const contentList = contentListParam.filter((content) => content.detailedLocation === detailedLocation);
    return contentList;
  };

  const getShuffleContentList = ({ contentList, length }) => {
    for (let i = contentList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [contentList[i], contentList[j]] = [contentList[j], contentList[i]];
    }
    if (!length) {
      return contentList;
    } else {
      return contentList.slice(0, length);
    }
  };

  watch(
    () => languageRef.value,
    (newLang) => {
      contentListRef.value = newLang === 'ko' ? CONTENT_LIST_KO.dataList : CONTENT_LIST_EN.dataList;
    }
  );

  const getContentById = (id) => {
    for (let i = 0; i < contentListRef.value.length; i++) {
      if (contentListRef.value[i].id == id) {
        return contentListRef.value[i];
      }
    }
    return null;
  };

  const contentChacngeTimer = () => {
    if (loadingTimer) clearTimeout(loadingTimer);
    isContentLoading.value = true;
    loadingTimer = setTimeout(() => {
      isContentLoading.value = false;
    }, 1500);
  };

  return {
    contentListRef,
    selectedContentRef,
    setSelectedContent,
    setComplateId,
    getExhibitionContentList,
    getSelectedContent,
    getKeywordsContentList,
    getKeywordContentList,
    getLocationContentList,
    getYangnimContentList,
    getSameAdressContentList,
    getContentExhibitionType,
    getShuffleContentList,
    getContentListByPavilionLocation,
    clearSelectedContent,
    getContentById,
    findContentById,
    findIsComplate,
    detailedLocationRef,
    isTagging,
    isContentLoading,
    contentChacngeTimer,
    filterUncomplateContentList,
  };
});
