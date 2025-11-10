<script setup>
import { defineProps, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import Button from '../../../shared/components/Button.vue';
import MainLoading from '../../../shared/components/MainLoading.vue';
import { useGameStore } from '../../../app/store/useGameStore';
import DownloadButton from '../../../entities/game/DownloadButton.vue';

// const API_URL = 'https://api.stability.ai/v2beta/stable-image/generate/sd3';
const API_URL = 'https://api.stability.ai/v2beta/stable-image/generate/ultra';
const STABILITY_API_KEY = 'sk-cD8t0xqaanFuazdUufkpiFTw4yGxjS6QU8oNs5z3shUzMJnN';

const TRANSLATION_API_URL = 'https://translation.googleapis.com/language/translate/v2';
const TRANSLATION_API_KEY = 'AIzaSyBV3UuooW5e6riAXMVU8o1Ta-Am1zX3Z_Q';

const props = defineProps({
  isKorean: {
    type: Boolean,
    required: true,
  },
});

const route = useRoute();
const router = useRouter();

const userInput = ref(route.query.input || '');

const { addGameToCompleted, setWishImage } = useGameStore();

const imageUrl = ref('');
const isLoading = ref(false);
const error = ref('');

/**
 * Detect if the text contains Korean characters.
 * @param {string} text
 * @returns {boolean}
 */
function isKorea(text) {
  return /[\u3131-\uD79D]/giu.test(text);
}

/**
 * Translate text from Korean to English using Google Cloud Translation API.
 * @param {string} text
 * @returns {Promise<string>}
 */
async function translateToEnglish(text) {
  try {
    const response = await axios.post(`${TRANSLATION_API_URL}?key=${TRANSLATION_API_KEY}`, {
      q: text,
      source: 'ko',
      target: 'en',
      format: 'text',
    });

    if (response.data && response.data.data && response.data.data.translations.length > 0) {
      return response.data.data.translations[0].translatedText;
    } else {
      throw new Error('Translation failed: Invalid response structure.');
    }
  } catch (err) {
    console.error('번역 오류:', err);
    throw new Error('번역에 실패했습니다. 다시 시도해주세요.');
  }
}

async function generateImage(text) {
  isLoading.value = true;
  error.value = '';
  try {
    // If the text is in Korean, translate it to English
    let prompt = text;
    if (isKorea(text)) {
      prompt = await translateToEnglish(text);
    }

    const payload = {
      prompt: prompt,
      output_format: 'jpeg',
    };

    const formData = new FormData();
    for (const key in payload) {
      formData.append(key, payload[key]);
    }

    const response = await axios.post(API_URL, formData, {
      validateStatus: undefined,
      responseType: 'arraybuffer',
      headers: {
        Authorization: `Bearer ${STABILITY_API_KEY}`,
        Accept: 'image/*',
        ...formData.getHeaders?.(),
      },
    });

    if (response.status === 200) {
      imageUrl.value = URL.createObjectURL(new Blob([response.data], { type: 'image/jpeg' }));
    } else {
      throw new Error(`${response.status}: ${response.data.toString()}`);
    }
  } catch (err) {
    console.error('이미지 생성 오류:', err);
    error.value = err.message || '이미지 생성에 실패했습니다. 다시 시도해주세요.';
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  if (userInput.value.trim() !== '') {
    generateImage(userInput.value);
  }
});

function restart() {
  router.push({ name: 'Wish', params: { id: '1' } });
}
const handleDownloadClick = (imageUrl) => {
  const a = document.createElement('a');
  a.href = imageUrl;
  a.download = 'image.png';
  a.click();
};

function finish() {
  let contentClearArray = localStorage.getItem('contentClearArray');

  if (contentClearArray) {
    contentClearArray = JSON.parse(contentClearArray);
  } else {
    contentClearArray = [];
  }

  if (contentClearArray.length < 4 && !contentClearArray.includes('wish')) {
    contentClearArray.push('wish');
    localStorage.setItem('contentClearArray', JSON.stringify(contentClearArray));
  }

  setWishImage({ imageUrl: imageUrl.value });

  addGameToCompleted({ id: 0 });

  router.push({
    name: 'MainChat',
    query: {
      completeId: 0,
    },
  });
}
</script>
<template>
  <div class="overlay">
    <MainLoading v-if="isLoading" />
    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div class="image-container" v-if="imageUrl">
      <h1 class="title dnf-font bold-20px">{{ props.isKorean ? '내가 그리운 것은...' : 'What I miss is...' }}</h1>
      <img :src="imageUrl" alt="생성된 이미지" class="generated-image" />

      <DownloadButton @click="handleDownloadClick(imageUrl)" class="download-button" />

      <p class="description text-sm">
        {{
          props.isKorean
            ? `그립고 소중한 기억들
        잊지 않고 간직할 수 있게 기도해봐요.`
            : `Memories that are missed and cherished
        Pray that you can keep them without forgetting.`
        }}
      </p>
    </div>

    <div class="button-container">
      <Button
        class="white md"
        label-size="text-semi-bold"
        @click="restart"
        :label="props.isKorean ? '다시 시작' : 'Restart'"
      />
      <Button class="main md" label-size="text-semi-bold" @click="finish" :label="props.isKorean ? '완료' : 'Done'" />
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  font-size: 24px;
  text-align: center;
}

.image-container {
  position: relative;
  top: 15%;
  width: 70vw;
  height: 70vw;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.generated-image {
  border-radius: 12px;
}

.loading {
  width: 70vw;
  height: 70vw;
}

.description {
  text-align: center;
}

.button-container {
  position: fixed;
  bottom: 20px;
  display: flex;
  gap: 10px;
}
.download-button {
  position: absolute;
  top: 65%;
  right: -34px;
}
</style>
