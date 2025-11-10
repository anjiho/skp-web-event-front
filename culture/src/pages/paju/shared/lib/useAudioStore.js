import { defineStore, storeToRefs } from 'pinia';
import { ref, watch,reactive } from 'vue';
import { useLanguageStore } from './../../app/store/useLanguageStore';

export const useAudioStore = defineStore('audio', () => {
  const languageStore = useLanguageStore();
  const { isKorean } = storeToRefs(languageStore);

  const koreaAudioFiles = {
    onboarding: ['https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/home-kor-01.mp3'],
    intro: ['https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/camp-KOR-01.mp3',
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/chat-KOR-01.mp3'
    ],
    docent: [
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/CAMP_DOCENT_KO/camp-KOR-00-01.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/CAMP_DOCENT_KO/camp-KOR-00-02.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-01.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-02.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-03.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-04.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-05.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-06.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-07.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-08.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-09.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-10.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-11.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-12.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-13.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-14.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-15.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-16.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-17.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-01-18.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-01.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-02.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-03.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-04.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-05.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-06.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-07.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-08.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-09.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-10.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-11.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-12.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-13.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-14.mp3',
      'https://dt-static.syrup.co.kr/docent/kor_camp/camp-KOR-02-15.mp3',
    ],
  };
  const englishAudioFiles = {
    onboarding: ['https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/home-ENG-01.mp3'],
    intro: ['https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/camp-ENG-01.mp3',
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/chat-ENG-01.mp3'
    ],
    docent: [
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-00-01.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-00-02.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-01.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-02.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-03.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-04.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-05.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-06.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-07.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-08.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-09.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-10.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-11.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-12.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-13.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-14.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-15.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-16.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-17.mp3',
      'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/camp/camp-ENG-01-18.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-01.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-02.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-03.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-04.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-05.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-06.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-07.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-08.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-09.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-10.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-11.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-12.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-13.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-14.mp3',
      'https://dt-static.syrup.co.kr/docent/eng_camp/camp-ENG-02-15.mp3',
    ],
  };
  const audioElementsPerLanguage = reactive({});

  const audioElements = ref({ onboarding: [], intro: [], docent: [] });
  const currentLanguage = ref(isKorean.value ? 'korean' : 'english');

  const isLoading = ref(true);
  const loadError = ref(null);
  const isAudioLoaded = ref(false);

  const languages = ['korean', 'english'];

  const initializeAudioStorage = () => {
    languages.forEach((language) => {
      if (!audioElementsPerLanguage[language]) {
        audioElementsPerLanguage[language] = { onboarding: [], intro: [], docent: [] };
      }
    });
  };
  
  const loadAudioFiles = async (types) => {
      for (const language of languages) {
        const audioFiles = language === 'korean' ? koreaAudioFiles : englishAudioFiles;
        
        for (const type of types) {
          const urls = audioFiles[type];
          if (!urls) {
            console.warn(`No audio files found for type "${type}" in language "${language}".`);
            continue;
          }
  
          const elements = await Promise.all(
            urls.map(
              (url) =>
                new Promise((resolve, reject) => {
                  const audio = new Audio();
                  audio.src = url;
                  audio.crossOrigin = 'anonymous';
                  audio.load();
  
                  // canplaythrough 이벤트 발생 시 resolve
                  audio.addEventListener('canplaythrough', () => {
                    resolve(audio);
                  });
  
                  // 에러 발생 시 reject
                  audio.addEventListener('error', (e) => {
                    reject(new Error(`Failed to load audio at ${url}: ${e.message}`));
                  });
                })
            )
          );
  
          // 로드된 오디오 요소를 저장
          audioElementsPerLanguage[language][type] = elements;
        }
      }
  };
  
  // Onboarding과 Intro 오디오 로딩 함수
  const loadOnboardingAndIntroAudio = async () => {
    initializeAudioStorage();
    isLoading.value = true;
  
    try {
      await loadAudioFiles(['onboarding', 'intro']);
  
      audioElements.value = audioElementsPerLanguage['korean'];
      isAudioLoaded.value = true;
    } catch (error) {
      loadError.value = error;
      console.error('Onboarding 및 Intro 오디오 파일 로드 중 오류:', error);
    } finally {
      isLoading.value = false;
    }
  };
  
  const loadDocentAudio = async () => {
    if (!audioElementsPerLanguage['korean'] || !audioElementsPerLanguage['english']) {
      console.warn('먼저 Onboarding과 Intro 오디오를 로드하세요.');
      return;
    }
  
    isLoading.value = true;
  
    try {
      await loadAudioFiles(['docent']);
  
      isAudioLoaded.value = true; // 필요에 따라 상태 업데이트
    } catch (error) {
      loadError.value = error;
      console.error('Docent 오디오 파일 로드 중 오류:', error);
    } finally {
      isLoading.value = false;
    }
  };
 
  const getAudioElement = (type, index) => {
    const language = currentLanguage.value;
    if (
      audioElementsPerLanguage[language] &&
      audioElementsPerLanguage[language][type] &&
      audioElementsPerLanguage[language][type][index]
    ) {
      return audioElementsPerLanguage[language][type][index];
    } else {
      console.warn(`오디오 요소를 찾을 수 없습니다. 언어: ${language}, 타입: ${type}, 인덱스: ${index}`);
      return null;
    }
  };

  const audioPlay = (type, index) => {
    const audioElement = getAudioElement(type, index);
    if (audioElement) {
      audioElement.play();
    }
  };

  const currentAudioElement = ref(null);

  const initializeAudio = async (language) => {
    isLoading.value = true;

    // 언어별 오디오 요소가 이미 로드되었는지 확인
    if (audioElementsPerLanguage[language]?.onboarding.length > 0) {
      // 이미 로드된 오디오 요소를 재사용
      audioElements.value = audioElementsPerLanguage[language];
      isLoading.value = false;
    } 
  };

  watch(isKorean, (newValue) => {
    const language = newValue ? 'korean' : 'english';
    currentLanguage.value = language;
    initializeAudio(language);
  });

  // 초기 언어 설정에 따른 오디오 로드
  const initialLanguage = isKorean.value ? 'korean' : 'english';
  initializeAudio(initialLanguage);

  return {
    audioElements,
    isLoading,
    loadError,
    getAudioElement,
    currentAudioElement,
    loadOnboardingAndIntroAudio,
    loadDocentAudio,
    audioPlay,
    isAudioLoaded,
  };
});