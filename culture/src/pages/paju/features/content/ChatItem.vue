<script setup>
import { ref, defineProps, watchEffect, onMounted, nextTick } from 'vue';
import ReciveMessage from '../../entities/chat/ReciveMessage.vue';
import CampContentCard from '../../entities/content/CampContentCard.vue';
import SendMessage from '../../entities/chat/SendMessage.vue';
import ContentCard from '../../entities/content/ContentCard.vue';

const props = defineProps({
  chatInfo: { type: Object, required: false },
  content: { type: Object, required: false },
  reciver: { type: [Object, String], required: false },
  reciveMessage: { type: [String, Array], required: false },
  sendMessage: { type: String, required: false },
  isPrev: { type: Boolean, required: false },
  imageList: { type: [Array, String], required: false },
});

const chatItemElementRef = ref(null);
const currentIndex = ref(0);
const isContentVisible = ref(false);
const isCamp = ref(null);

watchEffect(() => {
  if (currentIndex.value === props.reciveMessage?.length - 1) {
    setTimeout(() => {
      isContentVisible.value = true;
    }, 1000);
  }
});

onMounted(async () => {
  if (props.isPrev) {
    isContentVisible.value = true;
  } else if (!props.reciveMessage) {
    isContentVisible.value = true;
  }

  await nextTick();
  isCamp.value = props.content?.contentType ? false : true;
});
</script>
<template>
  <article ref="chatItemElementRef" class="content-section">
    <SendMessage v-if="props.sendMessage" :message="props.sendMessage" />

    <ReciveMessage
      v-if="props.reciveMessage"
      :reciveMessage="props.reciveMessage"
      :reciver="props.reciver ? props.reciver : null"
      :imageList="props.imageList ? props.imageList : null"
      :isPrev="props.isPrev"
      :chatId="props.chatInfo?.id"
      v-model="currentIndex"
    />

    <CampContentCard
      v-if="isContentVisible && props.content && isCamp"
      :content="props.content"
      :isPrev="props.isPrev"
    />

    <ContentCard
      class="main-content-card"
      v-if="isContentVisible && props.content && !isCamp"
      :content="props.content"
    />
  </article>
</template>
<style scoped>
.content-section {
  z-index: 1;
}
.main-content-card {
  transform: translate(15px, 15px);
  width: 90%;
  margin-bottom: 10px;
}
</style>
