<script setup>
import Button from './Button.vue';
import { defineProps } from 'vue';
const props = defineProps({
  keywordGroupRef: Array,
  handleKeywordClick: Function,
  getIsSelected: Function,
});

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
        class="chip-keyword"
        :class="[props.getIsSelected(keyword.id) ? 'chip-selected' : 'chip-default']"
        :label="keyword.keyword"
      />
    </article>
  </section>
</template>
<style scoped>
.keyword-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.keyword-article-odd {
  display: flex;
  gap: 10px;
  padding-left: 10px;
}

.keyword-article-even {
  display: flex;
  gap: 10px;
}
</style>
