<script setup>
import { useLanguageStore } from '../../../app/store/useLanguageStore';
import Button from '../../../shared/components/Button.vue';
import Header from '../../../features/onboarding/components/Header.vue';
import Guide from '../../../entities/onboarding/components/Guide.vue';
import { defineEmits, onMounted } from 'vue';

const emit = defineEmits(['content-language']);

const { setInitLanguange } = useLanguageStore();

const handleLanguageClick = ({ language }) => {
    setInitLanguange({ language });
    emit('content-language');
};

const setVH = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
};

setVH();

onMounted(() => {
    if (window.innerHeight > 900) {
        window.innerHeight = 647;
    }
    setVH();
    window.addEventListener('resize', setVH);
    localStorage.setItem('prevUrl', 'qr');
});
</script>
<template>
    <main class="language-page">
        <Header class="header" />
        <Guide class="language-guide" :guide="['언어를 선택해주세요.']" />
        <div class="button-container">
            <Button class="language-button" @click="handleLanguageClick({ language: 'ko' })" label="한국어" />
            <Button class="language-button" @click="handleLanguageClick({ language: 'en' })" label="English" />
        </div>
    </main>
</template>
<style scoped>
.language-page {
    width: 100%;
    height: calc(100 * var(--vh));
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    position: fixed;
    background-color: white;
}

.header {
    position: fixed;
    top: calc(2 * var(--vh));
    width: 304px;
    margin: 0 12px calc(5 * var(--vh)) 0;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
}

.language-guide {
    position: absolute;
    top: calc(30 * var(--vh));
    height: calc(15 * var(--vh));
}

.button-container {
    position: absolute;
    display: flex;
    flex-direction: column;
    padding: 16px;
    gap: 12px;
    bottom: calc(2 * var(--vh));
}

.language-button {
    display: flex;
    width: 280px;
    height: 56px;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    border-radius: 4px;
    background-color: var(--color-black);
    color: var(--color-white);
}
</style>
