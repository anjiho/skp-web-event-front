<script setup>
import { S3 } from '../../../../app/constants/CONFIG';
</script>

<template>
  <img class="stone-guide" :src="`${S3}/GAME/STONE_GUIDE.webp`" alt="" />
</template>
<style scoped>
.stone-guide {
  width: 240px;
  height: 240px;
}
</style>
