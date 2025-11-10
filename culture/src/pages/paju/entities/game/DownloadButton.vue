<script setup>
import Button from '../../shared/components/Button.vue';
import SharedIcon from '../../shared/icons/SharedIcon.vue';
</script>
<template>
  <Button class="download-button" :icon="SharedIcon" />
</template>
<style scoped>
.download-button {
  background-color: var(--color-primary-300);
  border-radius: 0 4px 4px 0;
  padding: 5px 5px 0px 5px;
}
</style>
