<script setup>
import { onMounted, onUnmounted, computed, ref, defineProps, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useContentStore } from '../../app/store/useContentStore';

import ContentHeader from '../../entities/content/components/ContentHeader.vue';
import ContentGuide from '../../entities/content/components/ContentGuide.vue';
import ContentEnd from '../../entities/content/components/ContentEnd.vue';
import ContentLanguage from '../../entities/content/components/ContentLanguage.vue';
import Button from '../../shared/components/Button.vue';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

const { isKorean } = storeToRefs(useLanguageStore());

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  QR: {
    type: String,
    default: 'n',
  },
});

const isSvgVisible = ref(false);
const isGuideVisible = ref(false);
const isEndVisible = ref(false);
const isLanguage = ref(false);
const isHeaderVisible = ref(false);
const isModal = ref(false);
const isIos = ref(false);

const contentStore = useContentStore();
const { getContentById } = contentStore;

const router = useRouter();
const { params } = router.currentRoute.value;

const content = ref(null);
const contentGuideRef = ref(null);

const fetchContent = () => {
  content.value = getContentById(params.id);
};

fetchContent();

watch(isKorean, () => {
  fetchContent();
  headerTitle.value = computedHeaderTitle();

  guideTTS.value = content.value?.tts;
  guideScript.value = content.value?.artistIntroduction;
  guideId.value = content.value?.id;
  isGuideVisible.value = false;
  setTimeout(() => {
    isGuideVisible.value = true;
  }, 100);
});

const computedHeaderTitle = () => {
  if (content.value?.title && content.value?.artistName) {
    return `${content.value.title} - ${content.value.artistName}`;
  }
  return content.value?.title || content.value?.artistName;
};

const headerTitle = ref(computedHeaderTitle());
const guideTTS = computed(() => content.value?.tts);
const guideScript = computed(() => content.value?.artistIntroduction);
const guideId = computed(() => content.value?.id);

const baseUrl = process.env.VUE_APP_PAGE_PATH;

if (props.QR === 'y') {
  isLanguage.value = true;
}

const handleBackButton = () => {
  isModal.value = true;
};

const closeModal = () => {
  isModal.value = false;
};
const navigateToRoute = () => {
  const prevUrl = localStorage.getItem('prevUrl');
  if (prevUrl === 'qr') {
    router.push({
      name: 'Home',
      query: { contentId: params.id },
    });
  } else {
    window.location.href = prevUrl;
  }
};

const handleEndGuide = () => {
  isEndVisible.value = true;

  if (content.value?.finish) {
    content.value.finish = true;
  }
};

const handleLanguageClick = () => {
  isLanguage.value = false;
};

const handleContentInit = () => {
  isSvgVisible.value = true;
  isEndVisible.value = false;
};

onMounted(() => {
  isIos.value = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  history.pushState({ ...history.state, customKey: 'yourValue' }, '', location.href);

  window.addEventListener('popstate', () => {
    const currentState = { ...history.state };
    history.pushState(currentState, '', location.href);
    handleBackButton();
  });

  window.addEventListener('message', (event) => {
    if (event.data.message === 'Tracking has started') {
      if (contentGuideRef.value) {
        isSvgVisible.value = false;
        contentGuideRef.value.handleGuideContainer();

        if (!isIos.value) {
          setTimeout(() => {
            contentGuideRef.value.handlePlayClick();
          }, 1000);
        }
      }
    } else if (event.data.message === 'Onirix SDK initialized') {
      const checkBufferInterval = setInterval(() => {
        if (contentGuideRef.value) {
          if (contentGuideRef.value.sound.buffer) {
            isHeaderVisible.value = true;
            isSvgVisible.value = true;
            clearInterval(checkBufferInterval);
          }
        }
      }, 100);
    } else if (event.data.message === 'Onirix SDK started') {
      isGuideVisible.value = true;
    }
  });
});

onUnmounted(() => {
  window.removeEventListener('popstate', handleBackButton);
  window.removeEventListener('message', () => { });
});
</script>

<template>
  <ContentLanguage v-if="isLanguage" @content-language="handleLanguageClick" />
  <div v-show="isHeaderVisible">
    <ContentHeader :title="headerTitle" :contentId="props.id" />
  </div>
  <iframe v-if="!isLanguage" class="ar-scene" :src="`${baseUrl}/ar.html#/`" frameborder="0"></iframe>
  <ContentGuide v-if="isGuideVisible" ref="contentGuideRef" @end-guide="handleEndGuide" :contentTTS="guideTTS"
    :contentScript="guideScript" :contentId="guideId" />
  <ContentEnd v-if="isEndVisible" @content-init="handleContentInit" :contentId="params.id" />
  <div v-show="isSvgVisible" class="svg-overlay">
    <div class="lottie-container">
      <svg width="167" height="193" viewBox="0 0 167 193" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M41.9237 10.0117C38.6902 6.77819 39.2291 2.93843 39.9027 1.42274C40.4118 -1.10342 50.0074 8.49598 54.5545 9.00121C59.1016 9.50644 67.6905 12.5378 70.2167 14.0535C72.7428 15.5692 68.1957 10.0117 74.2585 12.5378C79.1087 14.5588 78.6372 18.0954 77.7951 19.6111C81.3318 23.6529 93.1643 24.719 94.4678 51.4406C95.4782 72.1552 82.679 84.1123 74.2585 87.312C79.8161 87.312 89.4155 94.3853 89.4155 96.4062C89.4155 98.0229 88.0682 97.7535 87.3945 97.4167C89.0786 98.2587 92.4468 100.246 92.4468 101.459C92.4468 102.382 91.8611 102.192 91.3585 101.826C92.4472 102.787 94.1143 104.44 94.4678 105.5C94.872 106.713 94.2994 107.016 93.9625 107.016C96.4887 109.542 98.5096 114.089 95.4782 114.089C93.4737 114.089 92.0215 112.018 91.2928 110.444C91.7226 111.829 91.6986 113.584 89.4155 113.584C86.5862 113.584 84.1947 110.553 83.3527 109.037C84.1947 110.721 85.2726 114.19 82.8475 114.595C80.4223 114.999 78.4688 111.395 77.7951 109.542C77.391 120.051 68.5326 127.731 64.1539 130.257C62.9413 132.682 62.975 136.319 63.1434 137.835C65.5685 137.835 68.1957 139.856 69.2062 140.867C69.543 141.54 69.9135 142.887 68.701 142.887C67.7799 142.887 67.3836 142.304 67.2462 141.803C67.2756 142.498 66.9868 143.393 65.6696 143.393C64.0528 143.393 62.6382 142.382 62.133 141.877C61.3246 143.09 59.4384 143.056 58.5964 142.887C57.5859 142.887 55.565 142.584 55.565 141.372C55.565 140.159 57.5859 139.182 58.5964 138.846C58.5964 136.421 57.9227 133.12 57.5859 131.772C53.9482 132.581 45.9656 131.772 42.429 131.267C41.2164 133.692 40.9133 136.993 40.9133 138.34C44.1467 138.745 44.6183 140.867 44.4499 141.877C44.4499 142.685 43.1026 142.214 42.429 141.877C41.2164 144.706 38.8923 143.73 37.8819 142.887C37.0735 144.1 34.8505 143.393 33.84 142.887C32.2233 143.292 31.4823 142.382 31.3139 141.877C31.3139 137.33 35.861 138.34 36.8714 137.835C37.6798 137.431 36.5346 133.288 35.861 131.267C22.7249 127.225 19.3567 114.931 20.1988 108.027C19.1883 109.879 16.7632 113.685 15.1465 114.089C13.5299 114.493 13.1256 111.563 13.1255 110.047C12.2835 110.721 10.2963 112.27 9.08377 113.079C7.87127 113.887 6.89441 112.742 6.55754 112.068C4.70503 113.079 1 114.493 1 112.068C1 109.643 4.03139 107.016 5.54708 106.006C4.70503 106.342 3.02092 106.814 3.02092 106.006C3.02092 105.197 5.71554 102.301 7.06285 100.953C6.55761 101.29 5.6482 101.56 6.05238 99.9428C6.36631 98.6871 7.91962 97.5534 9.15007 96.8729C8.60463 97.064 8.2938 96.9543 9.08377 95.901C10.2963 94.2842 13.6309 92.5328 15.1465 91.8591H13.6309C14.8434 89.8382 21.2093 87.312 24.2407 86.3016C11.6099 81.7546 1.70741 58.817 8.57856 37.7994C15.4497 16.7818 33.6716 10.5169 41.9237 10.0117Z"
          fill="url(#paint0_linear_439_9245)" fill-opacity="0.12" stroke="#FEFEFE" stroke-linecap="square"
          stroke-linejoin="round" stroke-dasharray="5 5" />
        <circle opacity="0.3" cx="81" cy="110" r="20" fill="#FEFEFE" />
        <circle cx="81" cy="110" r="13" fill="#FEFEFE" />
        <g clip-path="url(#clip0_439_9245)">
          <rect x="98.2812" y="126.653" width="11" height="11" transform="rotate(-36.2632 98.2812 126.653)"
            fill="#FEFEFE" />
          <rect x="108.496" y="125.361" width="11" height="11" transform="rotate(-36.2632 108.496 125.361)"
            fill="#FEFEFE" />
          <path
            d="M100 126.59L91.6955 115.27C89.9762 112.926 86.7224 112.39 84.4298 114.072C82.1345 115.756 81.6686 119.02 83.3879 121.364L104.065 149.55L96.2053 148.242C95.3977 148.103 94.5697 148.141 93.7778 148.351C92.9858 148.561 92.2485 148.94 91.6162 149.461C90.9838 149.982 90.4713 150.634 90.1135 151.371C89.7557 152.108 89.5611 152.914 89.5428 153.733C89.5077 155.044 89.8996 156.332 90.6596 157.401C91.4195 158.471 92.5063 159.264 93.7563 159.663L110.415 164.929C114.194 166.125 116.082 166.721 117.954 166.889C120.812 167.149 123.666 166.689 126.268 165.553C127.975 164.809 129.547 163.656 132.695 161.347C138.694 156.946 141.693 154.746 143.392 152.052C144.681 149.993 145.522 147.687 145.861 145.282C146.201 142.877 146.031 140.428 145.364 138.092C144.486 134.974 142.228 131.897 137.719 125.75L132.587 118.754C130.558 115.988 126.87 115.064 123.866 116.57L122.799 117.104C122.42 117.3 122.088 117.577 121.827 117.914C121.566 118.251 121.382 118.642 121.287 119.058C121.192 119.473 121.189 119.905 121.278 120.322C121.367 120.739 121.546 121.132 121.803 121.473M99.9962 126.585L100.996 124.595C101.479 123.636 102.154 122.753 103.14 122.344C104.589 121.762 106.19 121.682 107.69 122.115C109.19 122.548 110.501 123.47 111.417 124.734M99.9962 126.585L105.188 133.657L99.9962 126.585ZM111.417 124.734L113.493 127.564L111.417 124.734ZM111.417 124.734C110.274 123.175 110.585 120.996 112.111 119.876C115.17 117.632 119.51 118.347 121.803 121.473M121.803 121.473L123.877 124.3L121.803 121.473Z"
            fill="#FEFEFE" />
          <path
            d="M100 126.59L91.6955 115.27C89.9762 112.926 86.7224 112.39 84.4298 114.072C82.1345 115.756 81.6686 119.02 83.3879 121.364L104.065 149.55L96.2053 148.242C95.3977 148.103 94.5697 148.14 93.7778 148.351C92.9858 148.561 92.2485 148.94 91.6162 149.461C90.9838 149.982 90.4713 150.634 90.1135 151.371C89.7557 152.108 89.5611 152.914 89.5428 153.733C89.5077 155.044 89.8996 156.332 90.6596 157.401C91.4195 158.471 92.5063 159.264 93.7563 159.663L110.415 164.929C114.194 166.125 116.082 166.721 117.954 166.889C120.812 167.149 123.666 166.689 126.268 165.553C127.975 164.809 129.547 163.656 132.695 161.347C138.694 156.946 141.693 154.746 143.392 152.052C144.681 149.993 145.522 147.687 145.861 145.282C146.201 142.877 146.031 140.428 145.364 138.092C144.486 134.974 142.228 131.897 137.719 125.75L132.587 118.754C130.558 115.988 126.87 115.064 123.866 116.57L122.799 117.104C122.42 117.3 122.088 117.577 121.827 117.914C121.566 118.251 121.382 118.642 121.287 119.058C121.192 119.473 121.189 119.905 121.278 120.322C121.367 120.739 121.546 121.132 121.803 121.473M121.803 121.473C119.51 118.347 115.17 117.632 112.111 119.876C110.585 120.996 110.274 123.175 111.417 124.734M121.803 121.473L123.877 124.3M111.417 124.734C110.501 123.47 109.19 122.548 107.69 122.115C106.19 121.682 104.589 121.762 103.14 122.344C102.154 122.753 101.479 123.636 100.996 124.595L99.9962 126.585L105.188 133.657M111.417 124.734L113.493 127.564"
            stroke="#4C5156" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        </g>
        <defs>
          <linearGradient id="paint0_linear_439_9245" x1="53" y1="51.5" x2="141.5" y2="116"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#E1E1E1" />
            <stop offset="1" stop-color="#737373" stop-opacity="0" />
          </linearGradient>
          <clipPath id="clip0_439_9245">
            <rect width="80" height="80" fill="white" transform="translate(54.4668 127.789) rotate(-36.2632)" />
          </clipPath>
        </defs>
      </svg>
    </div>
    <div class="svg-text">
      <p v-if="isKorean" class="modal-text">원하는 곳의 바닥을 터치해서</p>
      <p v-else class="modal-text">Touch the floor to go</p>
      <p v-if="isKorean" class="modal-text">도슨트 가이드를 배치하면 안내가 시작됩니다.</p>
      <p v-else class="modal-text">Place the docent guide to begin.</p>
    </div>
  </div>
  <div v-if="isModal" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-texts">
        <p v-if="isKorean" class="modal-text">도슨트를 완료하지 못했어요.</p>
        <p v-else class="modal-text">The docent has not been completed.</p>
        <p v-if="isKorean" class="modal-text">도슨트를 중단하시겠습니까?</p>
        <p v-else class="modal-text">Would you like to discontinue?</p>
      </div>
      <div class="modal-buttons">
        <Button class="md chip-light-gray button modal-button" @click="navigateToRoute"
          :label="isKorean ? '종료' : 'Quit'" />
        <Button class="md black button modal-button" @click="closeModal" :label="isKorean ? '계속 듣기' : 'Continue'" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ar-scene {
  width: 100%;
  height: calc(var(--vh) * 100);
}

.lottie-container {
  position: absolute;
  top: calc(var(--vh) * 72.5);
  left: 60%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  pointer-events: none;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal-content {
  position: relative;
  width: 344px;
  height: 156px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: var(--color-white);
  color: var(--color-gray-50);
  border-radius: 4px;
  border: 1px solid var(--color-gray-20);
}

.modal-texts {
  height: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 8px;
  gap: 1px;
}

.modal-buttons {
  width: 100%;
  height: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.svg-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100 * var(--vh));
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  pointer-events: none;
  color: var(--color-white);
}

.svg-text {
  position: absolute;
  width: 100%;
  top: calc(var(--vh) * 90);
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}
</style>
