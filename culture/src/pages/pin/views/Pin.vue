<script setup>
import { onMounted, ref, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { MediaRecorder } from '../../../js/mediarecorder/mediarecorder.js';
import { vpsModule } from '../../../js/vps2.js';
import { EventBus } from '../../../js/EventBus.js';
import * as THREE from 'three';

const router = useRouter();
const isAR = ref(true);
const seed = localStorage.getItem('seed');

const isSaving = ref(false);
const progress = ref(0);
const showSaveButton = ref(false);
const isCamera = ref(false);

const cameraToggle = (index) => {
  isCamera.value = index;
};

const audioUrlArray = [
  'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/Nurigom-love.mp3',
  'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/Nurigom-hope.mp3',
  'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/Nurigom-luck.mp3',
];

const soundEffect = ref(null);

const soundOne = (index) => {
  if (index === 'play') {
    soundEffect.value.play();
  } else if (index === 'stop') {
    soundEffect.value.stop();
  }
};

EventBus.on('soundOne', soundOne);

const vpsModuleInstance = vpsModule({
  cameraToggle: cameraToggle,
  seed: seed,
});

const restartRecording = () => {
  initVpsModule();
  MediaRecorder.cancelRecording();
  MediaRecorder.closePreview();
  cameraToggle(false);
};

const saveRecording = () => {
  try {
    let videoPeding = MediaRecorder.videoPendingCheck();
    if (videoPeding) {
      isSaving.value = true;
      progress.value = 0;
      showSaveButton.value = false;

      const interval = setInterval(() => {
        videoPeding = MediaRecorder.videoPendingCheck();
        if (progress.value >= 100) {
          clearInterval(interval);
          showSaveButton.value = true;
        } else if (!videoPeding) {
          clearInterval(interval);
          progress.value = 100;
          showSaveButton.value = true;
        } else {
          progress.value += 2.5;
        }
      }, 300);
    } else {
      isSaving.value = false;
      MediaRecorder.downloadFile();
    }
  } catch (error) {
    console.error(error);
  }
};

const confirmSave = () => {
  isSaving.value = false;
  MediaRecorder.downloadFile();
};

const exit = () => {
  isAR.value = false;
  router.push({
    name: 'Main',
  });
};

const initVpsModule = () => {
  // vpsModuleInstance.removeCurrentModel();
  console.log('initVpsModule');
};

// SNS Share Related Refs and Methods
const showSnsModal = ref(false);
const hashtags = ['#임진각', '#평화누리', '#수풀누리', '#DMZ', '#Peacepin'];

const shareProgress = ref(0);
const isSharing = ref(false);

const share = () => {
  showSnsModal.value = true;
  let videoPending = MediaRecorder.videoPendingCheck();

  if (videoPending) {
    isSharing.value = true;
    shareProgress.value = 0;

    const interval = setInterval(() => {
      videoPending = MediaRecorder.videoPendingCheck();
      if (shareProgress.value >= 100) {
        clearInterval(interval);
        isSharing.value = false;
      } else if (!videoPending) {
        clearInterval(interval);
        isSharing.value = false;
      } else {
        shareProgress.value += 4;
      }
    }, 300);
  }
};

const copyHashtags = () => {
  const hashtagText = hashtags.join(' ');
  navigator.clipboard
    .writeText(hashtagText)
    .then(() => {
      alert('해시태그가 복사되었습니다!');
    })
    .catch((err) => {
      console.error('해시태그 복사 실패:', err);
    });
};

const executeShare = () => {
  MediaRecorder.share();
  showSnsModal.value = false;
};

onMounted(() => {
  const onxrloaded = () => {
    const userConfiguredAudioOutput = ({ microphoneInput, audioProcessor }) => {
      const audioContext = audioProcessor.context;

      const listener = new THREE.AudioListener();

      listener.gain.connect(audioProcessor);
      listener.gain.connect(audioContext.destination);

      soundEffect.value = new THREE.Audio(listener);
      const audioLoader = new THREE.AudioLoader();
      audioLoader.load(audioUrlArray[seed], (buffer) => {
        soundEffect.value.setBuffer(buffer);
        soundEffect.value.setVolume(0.3);
        soundEffect.value.setLoop(false);
      });

      return microphoneInput;
    };

    const threejsAudioContext = THREE.AudioContext.getContext();
    MediaRecorder.initRecordButton();
    MediaRecorder.initMediaPreview();
    MediaRecorder.configure({
      maxDurationMs: 30000,
      maxDimensions: 720,
      configureAudioOutput: userConfiguredAudioOutput,
      audioContext: threejsAudioContext,
      requestMic: window.XR8.MediaRecorder.RequestMicOptions.MANUAL,
    });
    MediaRecorder.setCaptureMode('fixed');

    window.XR8.XrController.configure({ enableVps: true });
    window.XR8.addCameraPipelineModules([
      // Add camera pipeline modules.
      window.XR8.GlTextureRenderer.pipelineModule(), // Draws the camera feed.
      window.XR8.Threejs.pipelineModule(), // Creates a ThreeJS AR Scene.
      window.XR8.XrController.pipelineModule(), // Enables SLAM tracking.
      window.LandingPage.pipelineModule(), // Detects unsupported browsers and gives hints.
      window.VpsCoachingOverlay.pipelineModule(), // Shows the Lightship VPS coaching overlay.
      window.XRExtras.FullWindowCanvas.pipelineModule(), // Modifies the canvas to fill the window.
      window.XRExtras.Loading.pipelineModule(), // Manages the loading screen on startup.
      window.XRExtras.RuntimeError.pipelineModule(), // Shows an error image on runtime error.
      vpsModuleInstance,
    ]);

    window.VpsCoachingOverlay.configure({
      wayspotName: 'Pin project - No 1',
      animationDuration: 5000,
      promptPrefix: '',
      promptSuffix: '',
    });

    window.XR8.run({ canvas: document.getElementById('camerafeed') });
  };

  const load = () => {
    window.XRExtras.Loading.showLoading({
      onxrloaded: () => {
        onxrloaded();
      },
    });
  };
  load();

  const errorCallback = (error) => {
    console.log(error);
    if (error.code === error.PERMISSION_DENIED) {
      alert('LOCATION PERMISSIONS DENIED. PLEASE ALLOW AND TRY AGAIN.');
    }
  };
  navigator.geolocation.getCurrentPosition(() => { }, errorCallback);
});

onBeforeUnmount(() => {
  window.location.reload();
});
</script>

<template>
  <div>
    <div v-show="isCamera" id="recorder" class="recorder-container">
      <svg viewBox="0 0 38 38" class="progress-container">
        <circle class="progress-track" r="16" cx="19" cy="19"></circle>
        <circle id="progressBar" class="progress-bar" r="16" cx="19" cy="19"></circle>
        <circle class="loading-circle" r="16" cx="19" cy="19"></circle>
      </svg>

      <button id="recorder-button" class="style-reset">Record</button>
    </div>
    <div id="flashElement" class="flash-element"></div>

    <canvas v-if="isAR" id="camerafeed"></canvas>

    <div id="previewContainer" style="background-color: #b3e5fc">
      <div class="top-bar">
        <div class="preview-box">
          <img id="imagePreview" alt="Image Preview" />
          <video id="videoPreview" playsinline loop></video>
          <button id="toggleMuteButton" class="icon">
            <img id="muteButtonImg" src="//cdn.8thwall.com/web/img/mediarecorder/sound-on-v1.svg" alt="Mute/Unmute" />
          </button>
          <div class="finalize-container">
            <div id="finalizeText"></div>
            <progress id="finalizeProgressBar" value="0" max="100"></progress>
          </div>
        </div>
      </div>

      <div class="bottom-bar">
        <div class="finalize-container">
          <div id="finalizeText"></div>
          <progress id="finalizeProgressBar" value="0" max="100"></progress>
        </div>
        <button class="bottom-button" @click="restartRecording()">
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M12 5V1L8 5l4 4V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
          </svg>
          다시시작
        </button>
        <button class="bottom-button" @click="saveRecording()">
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
            <path d="M10.0581 1.94189L10.0581 13.3169" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
            <path d="M1 14.5V20H19.5V14.5" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
            <path d="M10.0581 13.3169L6.55811 9.81689" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
            <path d="M10.0581 13.3169L13.5581 9.81689" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
          </svg>
          저장
        </button>
        <button class="bottom-button" @click="share()">
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.02-4.11c.54.5 1.25.81 2.02.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.1 9.81C7.56 9.31 6.85 9 6.08 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.77 0 1.48-.31 2.02-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3z" />
          </svg>
          공유
        </button>
        <button class="bottom-button" @click="exit()">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M12.4299 14.5H23.8049" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
            <path d="M20.5 5H6V23.5H20.5" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
            <path d="M23.8049 14.5L20.3049 18" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
            <path d="M23.8049 14.5L20.3049 11" stroke="black" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" />
          </svg>
          나가기
        </button>
      </div>
    </div>
    <div v-if="isSaving" class="modal-overlay">
      <div class="modal-content">
        <h3>저장 중...</h3>
        <progress :value="progress" max="100"></progress>
        <div v-if="showSaveButton">
          <button @click="confirmSave()" class="share-button">저장 완료</button>
        </div>
      </div>
    </div>

    <div v-if="showSnsModal" class="modal-overlay">
      <div class="modal-content">
        <header class="modal-header">
          <p>SNS공유</p>
          <svg class="header-close" width="24" height="24" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_4011_492)">
              <mask id="mask0_4011_492" style="mask-type: alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                height="24">
                <rect width="24" height="24" fill="#D9D9D9" />
              </mask>
              <g mask="url(#mask0_4011_492)">
                <path
                  d="M12 13.4L7.09999 18.3C6.91665 18.4834 6.68332 18.575 6.39999 18.575C6.11665 18.575 5.88332 18.4834 5.69999 18.3C5.51665 18.1167 5.42499 17.8834 5.42499 17.6C5.42499 17.3167 5.51665 17.0834 5.69999 16.9L10.6 12L5.69999 7.10005C5.51665 6.91672 5.42499 6.68338 5.42499 6.40005C5.42499 6.11672 5.51665 5.88338 5.69999 5.70005C5.88332 5.51672 6.11665 5.42505 6.39999 5.42505C6.68332 5.42505 6.91665 5.51672 7.09999 5.70005L12 10.6L16.9 5.70005C17.0833 5.51672 17.3167 5.42505 17.6 5.42505C17.8833 5.42505 18.1167 5.51672 18.3 5.70005C18.4833 5.88338 18.575 6.11672 18.575 6.40005C18.575 6.68338 18.4833 6.91672 18.3 7.10005L13.4 12L18.3 16.9C18.4833 17.0834 18.575 17.3167 18.575 17.6C18.575 17.8834 18.4833 18.1167 18.3 18.3C18.1167 18.4834 17.8833 18.575 17.6 18.575C17.3167 18.575 17.0833 18.4834 16.9 18.3L12 13.4Z"
                  fill="white" />
              </g>
            </g>
            <defs>
              <filter id="filter0_d_4011_492" x="1.42499" y="1.42505" width="29.15" height="29.1499"
                filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha" />
                <feOffset dx="4" dy="4" />
                <feGaussianBlur stdDeviation="4" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_4011_492" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_4011_492" result="shape" />
              </filter>
            </defs>
          </svg>
        </header>
        <p class="modal-text">인스타그램에 아래 해시태그와 함께<br />AR 숏폼 영상을 공유해보세요!</p>

        <div class="hashtags-container">
          <div v-for="(tag, index) in hashtags" :key="index" class="hashtag">
            {{ tag }}
          </div>
        </div>

        <button @click="copyHashtags" class="copy-button">
          <!-- <img class="copy-button-text" :src="src.download" alt="" /> -->

          <p class="copy-button-text">
            <svg class="copy-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <mask id="mask0_4011_489" style="mask-type: alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="20"
                height="20">
                <rect width="20" height="20" fill="#D9D9D9" />
              </mask>
              <g mask="url(#mask0_4011_489)">
                <path
                  d="M7.5 15C7.0875 15 6.73438 14.8531 6.44062 14.5594C6.14687 14.2656 6 13.9125 6 13.5V3.5C6 3.0875 6.14687 2.73438 6.44062 2.44063C6.73438 2.14688 7.0875 2 7.5 2H15.5C15.9125 2 16.2656 2.14688 16.5594 2.44063C16.8531 2.73438 17 3.0875 17 3.5V13.5C17 13.9125 16.8531 14.2656 16.5594 14.5594C16.2656 14.8531 15.9125 15 15.5 15H7.5ZM7.5 13.5H15.5V3.5H7.5V13.5ZM4.5 18C4.0875 18 3.73437 17.8531 3.44062 17.5594C3.14687 17.2656 3 16.9125 3 16.5V5.75C3 5.5375 3.07145 5.35937 3.21435 5.21562C3.35727 5.07187 3.53435 5 3.7456 5C3.95687 5 4.13542 5.07187 4.28125 5.21562C4.42708 5.35937 4.5 5.5375 4.5 5.75V16.5H13.25C13.4625 16.5 13.6406 16.5715 13.7844 16.7144C13.9281 16.8573 14 17.0344 14 17.2456C14 17.4569 13.9281 17.6354 13.7844 17.7812C13.6406 17.9271 13.4625 18 13.25 18H4.5Z"
                  fill="#5569B2" />
              </g>
            </svg>
            <span class="copy-text">해시태그 복사하기</span>
          </p>
        </button>

        <div class="share-action">
          <progress v-if="isSharing" :value="shareProgress" max="100"></progress>
          <button v-else @click="executeShare" class="share-button">공유하기</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
#camerafeed {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.bottom-bar {
  position: absolute;
  bottom: -20px;
  left: -20px;
  width: 100%;
  height: 12.5%;
  background-color: #ffffff;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.bottom-button {
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  color: #000;
  text-align: center;
  font-family: Pretendard;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 20px;
}

.bottom-button svg {
  width: 24px;
  height: 24px;
  margin-bottom: 4px;
  transition: fill 0.3s;
}

.bottom-button:focus {
  outline: none;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  position: relative;
  background: white;
  padding: 20px;
  border-radius: 4px;
  text-align: center;
  width: 80%;
  max-width: 300px;
}

.modal-header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  padding: 15px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #5569b2;
  color: white;
  box-sizing: border-box;
  text-align: left;
  border-radius: 4px 4px 0 0;
}

.modal-header p {
  padding-left: 10px;
  text-align: left;
}

.modal-text {
  margin-top: 50px;
  margin-left: 10px;
  text-align: left;
}

.modal-content progress {
  width: 100%;
  height: 20px;
  margin-bottom: 20px;
}

.hashtags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0;
}

.hashtag {
  background-color: #ebedf5;
  color: #5569b2;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 14px;
}

.copy-button {
  width: 70vw;
  min-width: 248px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
}

.copy-button-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

.copy-text {
  /* 해시태그 복사하기 */

  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 24px;
  /* identical to box height, or 171% */
  text-decoration-line: underline;

  color: #5569b2;
}

.share-button {
  width: 70vw;
  min-width: 248px;
  height: 48px;
  padding: 10px 20px;
  background-color: #5569b2;
  border: none;
  color: white;
  border-radius: 20px;
  cursor: pointer;
}

.share-action {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.share-action progress {
  width: 100%;
  height: 20px;
}

.icon {
  left: 10px;
  bottom: 10px;
  width: 36px;
  height: 36px;
}
</style>
