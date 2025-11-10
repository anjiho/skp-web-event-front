<script setup>
import { computed, onMounted, ref, defineProps, nextTick } from 'vue';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '@/pages/gwangju/app/store/useLanguageStore';

import ContentCard from '../../../entities/content/components/ContentCard.vue';
import Guide from '../../../entities/content/components/Guide.vue';
import Button from '../../../shared/components/Button.vue';

const props = defineProps({
  contentList: { type: Array, required: true },
  guideList: { type: Array, required: false },
  isTutorial: { type: Boolean, required: false },
  complateTutorial: { type: Function, required: false },
  setIsChatScrollBottom: { type: Function, required: false },
  keyword: { type: String, required: false },
});

const { isKorean } = storeToRefs(useLanguageStore());
const contentListRef = ref(null);

const displayedContentList = ref([]);
const isButtonActive = computed(() => props.contentList.length !== displayedContentList.value.length);

const handleShowContent = async () => {
  if (props.complateTutorial) props.complateTutorial();
  const contentList = [...props.contentList];
  displayedContentList.value = contentList;
  if (props.setIsChatScrollBottom) props.setIsChatScrollBottom();

  await nextTick();
  contentListRef.value.scrollIntoView({ block: 'start' });
};

onMounted(() => {
  if (props.contentList.length < 4) {
    displayedContentList.value = [...props.contentList];
  } else {
    const isSmallDevice = window.innerHeight < 750;
    displayedContentList.value = props.contentList.slice(0, isSmallDevice ? 2 : 3);
  }
});
</script>
<template>
  <section ref="contentListRef" class="content-section">
    <Guide v-show="props.guideList" :guide-list="props.guideList" :keyword="props.keyword ? props.keyword : null" />
    <TransitionGroup name="list" tag="div" class="content-list-container">
      <ContentCard v-for="content in displayedContentList" :key="content.id" :content="content" />
    </TransitionGroup>
    <Button v-if="isButtonActive" @click="handleShowContent" :label="isKorean ? '더보기' : 'Show more'"
      class="button more-button gray-20 xs" />
    <div v-show="props.isTutorial" class="empty" />
  </section>
</template>
<style scoped>
.content-list-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 16px 0 16px;
  background-color: var(--color-gray-10);
}

.more-button {
  margin: 6px auto 6px auto;
}

.empty {
  width: 100%;
  height: calc(35 * var(--vh));
}
</style>
