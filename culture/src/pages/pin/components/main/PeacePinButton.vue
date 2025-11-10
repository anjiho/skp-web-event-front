<script setup>
import src from '../../app/constants/getImage';
</script>

<template>
  <div class="button-container">
    <button class="custom-button">
      <img class="label-image" :src="src.PEACE_TEXT_4" alt="" />
      <p class="danjung-font fix-stroke button-label">에 심기</p>
    </button>
    <figure class="button-back" />
  </div>
</template>

<style scoped>
.button-container {
  position: relative;
  width: 256px;
  height: 58px;
}
.custom-button {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(#ee534e 0%, #c73532 100%);
  color: white;
  border-radius: 50px;
  z-index: 1;
}
.label-image {
  position: absolute;
  top: 45%;
  left: 30%;
  transform: translate(-50%, -50%);
  width: 105px;
  height: 33px;
}

.button-label {
  -webkit-text-stroke: 3px #d20e00;
  position: absolute;
  top: 55%;
  left: 70%;
  transform: translate(-50%, -50%);
  text-wrap: nowrap;
  z-index: 1;
  font-size: 29px;
  font-weight: 900;
}

.button-back {
  position: absolute;
  width: 100%;
  height: 100%;
  bottom: -5px;
  border-radius: 50px;
  background-color: #ae2224;
  z-index: 0;
  left: 0;
}
</style>
