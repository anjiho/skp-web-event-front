<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import Loading from '../../shared/components/Loading.vue';

const router = useRouter();
const timerRef = ref(null);

onMounted(() => {
  timerRef.value = setTimeout(() => {
    router.push('/language');
  }, 4000);
});

onUnmounted(() => {
  clearTimeout(timerRef.value);
});
</script>
<template>
  <img src="" alt="" />
  <Loading />
</template>
