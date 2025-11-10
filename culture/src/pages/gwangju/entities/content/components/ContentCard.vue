<script setup>
import { useRouter } from 'vue-router';
import RightArrow from '../../../shared/icons/RightArrow.vue';
import ContentDefaultLogo from '@/pages/gwangju/entities/content/components/ContentDefaultLogo.vue';
import { useContentStore } from '@/pages/gwangju/app/store/useContentStore';
import { ref, defineProps } from 'vue';
import ContentComplateLogo from './ContentComplateLogo.vue';
import CheckRoundedIcon from '@/pages/gwangju/shared/icons/CheckRoundedIcon.vue';
import { useExhibitionStore } from '@/pages/gwangju/app/store/useExhibitionStore';

const { findIsComplate, getContentExhibitionType } = useContentStore();
const { setExhibition } = useExhibitionStore();
const router = useRouter();
const props = defineProps({
  content: Object,
});

const isComplate = ref(findIsComplate({ contentId: props.content.id }));

const handleContentClick = () => {
  const { content } = props;

  if (!content) {
    alert('콘텐츠가 없습니다.');
    return;
  }

  if (!content.id) {
    alert('콘텐츠 id가 없습니다.');
    return;
  }
  const exhibition = getContentExhibitionType({ contentId: +content.id });

  setExhibition({ exhibition: exhibition });

  const href = window.location.href;
  localStorage.setItem('prevUrl', href);

  router.push(`/content/${content.id}`);
};
</script>
<template>
  <article
    @click="handleContentClick"
    class="content-card"
    :class="isComplate ? 'complate-background' : 'default-background'"
  >
    <!-- <Image class="card-image" :src="props.content.image" /> -->
    <div class="card-image-container">
      <ContentComplateLogo v-show="isComplate" class="card-image card-complate-image" />
      <ContentDefaultLogo class="card-image card-default-image" />
    </div>
    <div class="content-text-container">
      <p class="content-place label-11px scroll">
        {{ props.content.location }} <span v-if="props.content.id <= 62">{{ props.content.detailedLocation }}</span>
      </p>
      <p class="content-title body-14px scroll">
        {{ props.content.artistName }}
      </p>
      <p class="content-name label-11px scroll">
        {{ props.content.title === '' ? '무제' : props.content.title }}
      </p>
    </div>
    <div class="content-icon icon-sm">
      <CheckRoundedIcon v-show="isComplate" class="complate" />
      <RightArrow v-show="!isComplate" class="arrow icon" />
    </div>
  </article>
</template>
<style scoped>
.content-card {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 8px 8px;
  margin-bottom: 5px;
  border-radius: 8px;
  border: 1px solid var(--color-gray-20);
  touch-action: pan-y;
}

.default-background {
  background-color: var(--color-white);
}

.complate-background {
  background-color: var(--color-gray-20);
}

.card-image-container {
  position: relative;
  min-width: calc(10 * var(--vh));
  min-height: calc(10 * var(--vh));
  width: calc(10 * var(--vh));
  height: calc(10 * var(--vh));
  padding: 2px 0;
  border-radius: 3.5px;
}

.card-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.card-complate-image {
  background-color: rgb(76, 81, 86);
  z-index: 1;
  border-radius: 3.5px;
}

.card-default-image {
  z-index: 0;
}
.content-text-container {
  min-width: 60vw;
  width: 60vw;
  padding-left: 9px;
}

.content-title {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 450;
}

.content-place {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-gray-40);
}

.content-name {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-gray-50);
}
.arrow {
  width: 100%;
  height: 100%;
}
.complate {
  width: 100%;
  height: 100%;
}
</style>
