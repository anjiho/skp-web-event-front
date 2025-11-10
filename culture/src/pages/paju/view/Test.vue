<script setup>
import { ref } from 'vue';
// import TestCanvas from '../shared/components/TestCanvas.vue';
import TestTwoCanvas from '../shared/components/TestTwoCanvas.vue';

const threeCanvasRef = ref(null);



</script>

<template>

    <TestTwoCanvas ref="threeCanvasRef" top="calc(50 * var(--vh))" left="50%" size-x="1" size-y="1" model-id="treeModel"
        model-size="0.2" />

</template>
<style scoped></style>
