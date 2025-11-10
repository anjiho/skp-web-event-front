<script setup></script>
<template>
    <main class="loading-page">
        <video autoplay muted loop playsinline src="https://paju.s3.ap-northeast-2.amazonaws.com/logo_loading.mp4"
            class="video" width="120px" height="120px" />
    </main>
</template>
<style scoped>
.loading-page {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    gap: 10px;
    height: 95%;
    position: fixed;
    z-index: 8;
    background-color: var(--color-white);
}
</style>
