<script setup>
import { ref, onMounted } from 'vue';
const isLoading = ref(false);

onMounted(() => {
    setTimeout(() => {
        isLoading.value = true;
    }, 3700);
});
</script>

<template>
    <div class="container">
        <div v-if="!isLoading" class="loading-screen">
            <div class="loading-text  pre-font">Loading the AR...</div>
            <img class="background" src="https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/main_bg.png" alt="background" />
        </div>

        <iframe v-show="isLoading" allow="camera;gyroscope;accelerometer;magnetometer;xr-spatial-tracking;microphone;"
            id="vpsModule" src="https://culturecon.8thwall.app/anywharesky/" class="vps-module"></iframe>
    </div>
</template>

<style scoped>
.container {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
}


.loading-screen {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 10;
}

.loading-text {
    font-size: 1.5rem;
    color: #2e448e;
    z-index: 1;
}

.background {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
}

.vps-module {
    width: 100%;
    height: 100vh;
    border: none;
}
</style>
