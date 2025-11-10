import { ref } from 'vue';
import useGetConstant from './useGetConstant';
import { KEYWORD_LIST_EN, KEYWORD_LIST_KO } from '@/assets/constants/KEYWORD_LIST';

const useKeyword = ({ groupSizes }) => {
  const { data } = useGetConstant(KEYWORD_LIST_KO, KEYWORD_LIST_EN);

  const keywordGroupRef = ref([]);
  const selectedKeywordList = ref([]);
  const selectedKeyword = ref(null);

  let currentIndex = 0;

  keywordGroupRef.value = groupSizes.reduce((acc, size) => {
    acc.push(data.value.slice(currentIndex, currentIndex + size));
    currentIndex += size;
    return acc;
  }, []);

  const addSelectedKeywordList = (id) => {
    if (selectedKeywordList.value.includes(id)) {
      selectedKeywordList.value = selectedKeywordList.value.filter((keyword) => keyword !== id);
    } else if (selectedKeywordList.value.length < 3) {
      selectedKeywordList.value.push(id);
    }
  };

  const setSelectedKeyword = (id) => {
    selectedKeyword.value = id;
  };

  const getIsSelected = (id) => {
    return selectedKeywordList.value.includes(id);
  };

  const getKeywordName = (id) => {
    const selectedKeywordName = data.value.find((keyword) => keyword.id === id);
    return selectedKeywordName.keyword;
  };

  return {
    keywordGroupRef,
    selectedKeywordList,
    selectedKeyword,
    addSelectedKeywordList,
    setSelectedKeyword,
    getIsSelected,
    getKeywordName,
  };
};

export default useKeyword;
