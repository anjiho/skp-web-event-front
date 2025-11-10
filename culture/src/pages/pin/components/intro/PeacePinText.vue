<script setup>
import src from '../../app/constants/getImage';
</script>

<template>
  <article class="peace-container">
    <figure class="peace-first-text">
      <img class="peace-image" :src="src.PEACE_TEXT_2" alt="" />
      <p class="peace-text">에</p>
    </figure>
    <p class="sub-text">소망을 피우는 방법</p>
  </article>
</template>
<style scoped>
.peace-container {
  margin: 40px 0 50px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.peace-first-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
}
.peace-text {
  position: relative;
  right: 0;
  top: 6px;
  font-size: 24px;
  color: white;
}
.peace-image {
  width: 104px;
}
.sub-text {
  font-size: 24px;
  color: white;
}
</style>
