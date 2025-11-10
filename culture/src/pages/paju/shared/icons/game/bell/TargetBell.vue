<template>
    <div class="image-container">
        <img src="https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/bell.png" alt="Image" />
        <div class="overlay-text">{{ text }}</div>
    </div>
</template>

<script>
export default {
    name: 'TargetBell',
    props: {
        text: {
            type: String,
            required: true,
        },
    },
    mounted() {
        const img = new Image();
        img.src = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/bell.png';
    },
};
</script>

<style scoped>
.image-container {
    position: relative;
    width: 72px;
    height: 81px;
}

.image-container img {
    width: 100%;
    height: 100%;
}

.overlay-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-family: Arial, sans-serif;
    font-size: 20px;
    text-align: center;
}
</style>