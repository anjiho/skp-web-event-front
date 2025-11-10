<script setup>
import { onMounted, onUnmounted, computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import ContentHeader from '../../features/docent/ContentHeader.vue';
import ContentGuide from '../../features/docent/ContentGuide.vue';
import ContentEnd from '../../features/docent/ContentEnd.vue';
import Tutorial from '../../features/docent/Tutorial.vue';

import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';
import { useMainContentStore } from '../../app/store/useMainContentStore';
import useModal from '../../shared/hooks/useModal';
import Modal from '../../shared/components/Modal.vue';

const { isKorean } = storeToRefs(useLanguageStore());
const { getMainContentById } = useMainContentStore();

const isSvgVisible = ref(false);
const isGuideVisible = ref(false);
const isEndVisible = ref(false);
const isHeaderVisible = ref(false);
const isModal = ref(false);
const isIos = ref(false);

const router = useRouter();
const { params } = router.currentRoute.value;

const content = ref(null);
const contentGuideRef = ref(null);

const fetchContent = () => {
  content.value = getMainContentById({ id: +params.id });
};

fetchContent();

watch(isKorean, () => {
  fetchContent();
  headerTitle.value = computedHeaderTitle();

  guideTTS.value = content.value?.tts;
  guideScript.value = content.value?.docent;
  guideId.value = content.value?.id;
  isGuideVisible.value = false;
  setTimeout(() => {
    isGuideVisible.value = true;
  }, 100);
});

const computedHeaderTitle = () => {
  return content.value?.title;
};

const headerTitle = ref(computedHeaderTitle());
const guideTTS = computed(() => content.value?.tts);
const guideScript = computed(() => content.value?.docent);
const guideId = computed(() => content.value?.id);

const baseUrl = process.env.VUE_APP_PAGE_PATH;

const openModal = () => {
  isModal.value = true;
};

const closeModal = () => {
  isModal.value = false;
};
const navigateToRoute = () => {
  router.push({
    name: 'Home',
    query: { contentId: params.id },
  });
};

const handleEndGuide = () => {
  isEndVisible.value = true;

  if (content.value?.finish) {
    content.value.finish = true;
  }
};

const handleContentInit = () => {
  isSvgVisible.value = true;
  isEndVisible.value = false;
};

const { getModalOption } = useModal({ toggleModal: closeModal, otherFunction: navigateToRoute });

const modalOption = getModalOption('exit-docent');

const handlePopState = () => {
  const currentState = { ...history.state };

  history.pushState(currentState, '', location.href);
  openModal();
};

onMounted(() => {
  isIos.value = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  history.pushState({ ...history.state, customKey: 'yourValue' }, '', location.href);

  window.addEventListener('popstate', handlePopState);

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
          if (contentGuideRef.value.sound) {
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
  window.removeEventListener('popstate', handlePopState);
  window.removeEventListener('message', () => { });
});
</script>

<template>
  <div>
    <transition name="fade">
      <Modal v-if="isModal" :modal-text-list="modalOption.modalTextList"
        :button-config-list="modalOption.buttonConfigList" :background-click="modalOption.backgroundClick" />
    </transition>

    <div v-show="isHeaderVisible">
      <ContentHeader :title="headerTitle" :contentId="params.id" />
    </div>
    <iframe class="ar-scene" :src="`${baseUrl}/paju_ar.html#/`" frameborder="0"></iframe>
    <ContentGuide v-if="isGuideVisible" ref="contentGuideRef" @end-guide="handleEndGuide" :contentTTS="guideTTS"
      :contentScript="guideScript" :contentId="guideId" />
    <ContentEnd v-if="isEndVisible" @content-init="handleContentInit" :contentId="params.id" />
    <Tutorial v-show="isSvgVisible" />
  </div>
</template>

<style scoped>
.ar-scene {
  width: 100%;
  height: calc(var(--vh) * 100);
}
</style>
