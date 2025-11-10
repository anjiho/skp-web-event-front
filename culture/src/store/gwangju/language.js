import translations from './translations'

const storedLanguage = localStorage.getItem('language') || 'ko'; // 로컬 스토리지에서 언어 가져오기, 없으면 기본값 'ko'

const state = () => ({
  language: storedLanguage, // 초기 언어 설정
  texts: translations[storedLanguage] // 초기 텍스트 데이터
})

const getters = {
  currentLanguage: (state) => state.language,
  currentTexts: (state) => state.texts
}

const actions = {
  setLanguage({ commit }, language) {
    localStorage.setItem('language', language); // 언어 설정을 로컬 스토리지에 저장
    commit('SET_LANGUAGE', language)
  }
}

const mutations = {
  SET_LANGUAGE(state, language) {
    state.language = language
    state.texts = translations[language] || translations['ko'] // 언어 변경 시 텍스트 데이터 업데이트
  }
}

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
}