<script setup>
import LogoIcon from '../share/LogoIcon.vue';
</script>
<template>
    <main class="loading-page">
        <LogoIcon class="video rotate" />
    </main>
</template>
<style scoped>
.loading-page {
    position: fixed;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100vh;
    z-index: 1000;
    background-color: var(--color-white);
    touch-action: none;
    will-change: left, top;
}

.video {
    width: 144px;
    height: 144px;
    margin-bottom: 52px;
}

.rotate {
    animation: rotate 1.2s infinite;
}

@keyframes rotate {
    0% {
        transform: rotate(0deg);
        opacity: 1;
    }

    25% {
        transform: rotate(-50deg);
        opacity: 0.6;
    }

    100% {
        transform: rotate(360deg);
        opacity: 1;
    }
}
</style>
