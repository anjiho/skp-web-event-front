<script setup>
import RightArrow from '../icons/paju/RightArrow.vue';

const props = defineProps({
  type: { type: String, required: true },
  emoji: { type: String, required: true },
  label: { type: String, required: true },
  click: { type: Function, required: true },
});
</script>
<template>
  <button @click="props.click" class="content-button">
    <div v-show="type === 'main'" class="content-button-label-main">
      <p class="emoji-main text-semi-bold">
        <span class="emoji"> {{ props.emoji + ' ' }}</span> {{ props.label }}
      </p>
      <RightArrow />
    </div>
    <p v-show="type === 'camp'" class="content-button-label-camp text-semi-bold">
      <span class="emoji">{{ props.emoji + ' ' }}</span
      >{{ props.label }}
    </p>
  </button>
</template>
<style scoped>
.content-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  background-color: var(--color-light-20);
  color: var(--color-black);
  border-radius: 8px;
}

.content-button-label-main {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  gap: 5px;
}

.content-button-label-camp {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.emoji-main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

.emoji {
  font-size: 16px;
}
</style>
