<script setup>
import { COUPON_LIST } from '../../assets/constants/COUPON_LIST';
</script>
<template>
  <section class="shop-section scroll">
    <h2 class="shop-guide">쿠폰</h2>
    <div class="coupon-list">
      <div v-for="(coupon, index) in COUPON_LIST" :key="index" class="coupon-container">
        <img class="coupon-image" :src="coupon.image" alt="coupon-image" />
        <p class="coupon-title">{{ coupon.title }}</p>
        <p class="coupon-seed">{{ coupon.seed }} 시드</p>
      </div>
    </div>
  </section>
</template>
<style scoped>
.shop-section {
  width: 100%;
  min-height: calc(92 * var(--vh) - 52px);
  max-height: calc(92 * var(--vh) - 52px);
  padding-top: 10px;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
}
.shop-guide {
  padding: 0 16px;
}
.coupon-list {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.coupon-container {
}
.coupon-image {
  border-radius: 8px 8px 0 0;
}
.coupon-title {
}
.coupon-seed {
}
</style>
