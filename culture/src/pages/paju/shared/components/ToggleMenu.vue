<script setup>
const props = defineProps({
  configList: {
    type: Array,
    required: true,
  },
  currentIndex: {
    type: Number,
    required: true,
  },
});
</script>

<template>
  <ul class="toggle-list">
    <li v-for="(item, index) in configList" :key="index" class="toggle-item">
      <button @click="item.click(index)" class="toggle-button title-18px"
        :class="{ 'toggle-button-active': props.currentIndex === index }">
        <p>{{ item.label }}</p>
      </button>
      <div v-if="index < configList.length - 1" class="middle-bar" />
    </li>
    <!-- <div class="bottom-bar" :class="props.currentIndex === 0 ? 'bottom-bar-left' : 'bottom-bar-right'" /> -->
  </ul>
</template>

<style scoped>
.toggle-list {
  min-width: 200px;
  max-width: 200px;
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 3px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.toggle-item {
  display: flex;
  align-items: center;
  flex: 1;
  position: relative;
}

.toggle-button {
  color: var(--color-dark-20);
  font-weight: 400;
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: center;
}

.toggle-button-active {
  color: var(--color-black);
  font-weight: 700;
}

.middle-bar {
  width: 1px;
  height: 12px;
  background-color: var(--color-light-30);
}

.bottom-bar {
  width: 24px;
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  border-radius: 1px;
  background-color: var(--color-blue-main);
  transition: transform 0.3s, width 0.3s;
}

.bottom-bar-left {
  transform: translateX(160%);
}

.bottom-bar-right {
  transform: translateX(580%);
}
</style>
