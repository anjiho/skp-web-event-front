<script setup>
import Button from './Button.vue';
import { defineProps } from 'vue';
const props = defineProps({
  keywordGroupRef: Array,
  handleKeywordClick: Function,
  getIsSelected: Function,
});

const isSmallDevice = window.innerHeight < 700 || window.innerWidth < 400;

const getClass = ({ index }) => {
  return index % 2 === 0 ? 'keyword-article-even' : 'keyword-article-odd';
};
</script>
<template>
  <section class="keyword-section scroll">
    <article
      class="keyword-article"
      v-for="(keywordList, i) in props.keywordGroupRef"
      :key="i"
      :class="getClass({ index: i + 1 })"
    >
      <Button
        v-for="keyword in keywordList"
        @click="props.handleKeywordClick(keyword.id)"
        :key="keyword.id"
        :class="[
          props.getIsSelected(keyword.id) ? 'chip-gray' : 'chip-white',
          isSmallDevice ? 'chip-keyword' : 'chip-keyword-lg',
        ]"
        :label="keyword.keyword"
      />
    </article>
  </section>
</template>
<style scoped>
.keyword-section {
  display: flex;
  flex-direction: column;
  overflow-x: scroll;
  gap: 10px;
}

.keyword-article-odd {
  display: flex;
  padding-left: 40px;
  gap: 10px;
}

.keyword-article-even {
  display: flex;
  padding-right: 40px;
  gap: 10px;
}
</style>
