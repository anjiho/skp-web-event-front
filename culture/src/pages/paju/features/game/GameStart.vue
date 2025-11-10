<script setup>
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';

import { defineProps, defineEmits } from 'vue';
import { useLanguageStore } from '../../app/store/useLanguageStore';

const props = defineProps({
    contentId: String,
});

const emit = defineEmits(['content-start']);

const { isKorean } = storeToRefs(useLanguageStore());
const router = useRouter();

const navigateToLocation = () => {
    router.push({
        name: 'Map',
        query: { contentId: props.contentId },
    });
};

const start = () => {
    emit('content-start');
};

</script>

<template>
    <div class="overlay">
        <div class="bottom-bar body-14px">
            <p v-if="isKorean">손가락을 내밀어 평화 비둘기를 불러</p>
            <p v-else>Reach out and call the peace dove</p>
            <p v-if="isKorean">오늘의 평화 명언을 확인하세요.</p>
            <p v-else>Check out today's peace quote.</p>
            <div class="button-group">
                <button class="button button-one" @click="navigateToLocation">{{ isKorean ? '위치 안내' : 'Directions'
                    }}</button>
                <button class="button button-two" @click="start">{{ isKorean ? '시작하기' : 'Start' }}</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.overlay {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: calc(var(--vh) * 23);
    background-color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: black;
    z-index: 1000;
    padding-bottom: 16px;
    box-sizing: border-box;
    border-radius: 24px 24px 0 0;
}

.bottom-bar {
    width: 100%;
    text-align: center;
    padding: calc(3 * var(--vh)) 20px 20px 20px;
    box-sizing: border-box;
    position: absolute;
    bottom: 0;
}

.bottom-bar p {
    color: black;
    text-align: center;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: -0.5px;
    margin: 0;
}

.button-group {
    margin-top: calc(3 * var(--vh));
    display: flex;
    justify-content: center;
    gap: 10px;
}

.button {
    width: 144px;
    height: 46px;
    cursor: pointer;
    border-radius: 4px;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 20px;
    letter-spacing: -0.5px;
    white-space: nowrap;
}

.button-one {
    color: var(--color-black);
    border: 1px solid var(--color-black);
    border-radius: 40px;
}

.button-two {
    background-color: var(--color-black);
    color: var(--color-white);
    border-radius: 40px;
}
</style>
