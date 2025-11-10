<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount,
  defineProps,
  watch,
  computed,
} from 'vue';
import {
  Scene,
  PerspectiveCamera,
  AmbientLight,
  DirectionalLight,
  AnimationMixer,
  LoopRepeat,
  Clock,
} from 'three';

import { useModelStore } from '../lib/useModelStore';
import { useRendererStore } from '../lib/useRendererStore';
import { useSoundStore } from '../../app/store/useSoundStore';
import { storeToRefs } from 'pinia';
import { useAudioStore } from '../lib/useAudioStore';

const props = defineProps({
  top: {
    type: String,
    default: 'calc(50 * var(--vh))',
  },
  left: {
    type: String,
    default: '50%',
  },
  sizeX: {
    type: String,
    default: '5',
  },
  sizeY: {
    type: String,
    default: '5',
  },
  modelSize: {
    type: String,
    default: '1.4',
  },
  modelId: {
    type: String,
    required: true,
  },
});

const canvasStyle = computed(() => ({
  top: props.top,
  left: props.left,
}));

const canvasRef = ref(null);

const soundStore = useSoundStore();
const { isMuted } = storeToRefs(soundStore);
const audioStore = useAudioStore();
const { getAudioElement } = audioStore;
const { currentAudioElement, loadError } = storeToRefs(audioStore);

let mixer = null;
let animations = null;
let action = null;
let clonedModel = null;

const modelStore = useModelStore();
const { getClonedModel, getCloneAnimation } = modelStore;

const soundPlay = (index, audioType) => {
  if (loadError.value) {
    console.log('오디오 로드 오류');
    return;
  }
  const audioElement = getAudioElement(audioType, index);
  if (!audioElement) {
    console.log('오디오 요소를 찾을 수 없습니다');
    return;
  }
  if (currentAudioElement.value && currentAudioElement.value !== audioElement) {
    currentAudioElement.value.pause();
    currentAudioElement.value.currentTime = 0;
  }
  try {
    audioElement.currentTime = 0;
    audioElement.volume = isMuted.value ? 0 : 0.7;
    audioElement
      .play()
      .then(() => {
        currentAudioElement.value = audioElement;
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('오디오 재생 중 오류:', error);
          alert('오디오 재생 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
        }
      });
    if (mixer) {
      action.play();
    }
    audioElement.onended = () => {
      if (mixer) action.stop();
      currentAudioElement.value = null;
    };
  } catch (e) {
    alert('오디오 재생 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    console.error('오디오 재생 중 오류:', e);
  }
};

const soundStop = () => {
  if (currentAudioElement.value) {
    currentAudioElement.value.pause();
    currentAudioElement.value.currentTime = 0;
    currentAudioElement.value = null;
  }
  if (mixer) {
    action.stop();
  }
};

const animationPlay = () => {
  if (mixer) {
    action.play();
  }
};

const changeModel = (newModelId) => {
  try {
    // Remove current model
    if (clonedModel) {
      scene.remove(clonedModel);
      clonedModel = null;
    }

    clonedModel = getClonedModel(newModelId);

    if (clonedModel) {
      clonedModel.scale.set(
        props.modelSize,
        props.modelSize,
        props.modelSize
      );
      clonedModel.position.set(0, 0, 0);
      scene.add(clonedModel);

      mixer = new AnimationMixer(clonedModel);
      animations = getCloneAnimation(newModelId);

      animations.forEach((clip) => {
        action = mixer.clipAction(clip);
        action.setLoop(LoopRepeat);
        mixer.timeScale = 1;
      });
    }
  } catch (err) {
    console.error('모델 변경 실패:', err);
  }
};

defineExpose({
  soundPlay,
  soundStop,
  animationPlay,
  changeModel,
});

if (currentAudioElement.value) {
  currentAudioElement.value.onended = () => {
    if (mixer) action.stop();
  };
}

watch(
  () => isMuted.value,
  (newValue) => {
    if (currentAudioElement.value) {
      currentAudioElement.value.muted = newValue;
    }
  }
);

const handleVisibilityChange = () => {
  if (document.hidden) {
    if (currentAudioElement.value) {
      currentAudioElement.value.pause();
      currentAudioElement.value.currentTime = 0;
    }
    if (mixer) {
      action.stop();
    }
  }
};

let scene, camera, renderer, clock;

const initializeScene = () => {
  scene = new Scene();
  camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 100);

  // Use the renderer from the renderer store
  const rendererStore = useRendererStore();
  renderer = rendererStore.getRenderer();

  // Initialize the renderer if it's not already
  if (!renderer) {
    rendererStore.initRenderer(props.sizeX, props.sizeY);
    renderer = rendererStore.getRenderer();
  }

  const ambientLight = new AmbientLight('#ffffff', 1.7);
  scene.add(ambientLight);

  const directionalLight = new DirectionalLight('#ffffff', 2.3);
  directionalLight.position.set(0.5, 0, 0.866);
  scene.add(directionalLight);

  clock = new Clock();
};

const loadModel = async () => {

  try {
    clonedModel = getClonedModel(props.modelId);
    if (clonedModel) {
      clonedModel.scale.set(
        props.modelSize,
        props.modelSize,
        props.modelSize
      );
      clonedModel.position.set(0, 0, 0);
      scene.add(clonedModel);

      mixer = new AnimationMixer(clonedModel);
      animations = getCloneAnimation(props.modelId);

      animations.forEach((clip) => {
        action = mixer.clipAction(clip);
        action.setLoop(LoopRepeat);
        mixer.timeScale = 1;
      });
    }
  } catch (err) {
    console.error('모델 로드 실패:', err);
  }

  camera.position.y = props.modelSize;
  camera.position.z = 2;
};

const animate = () => {
  const delta = clock.getDelta();

  if (mixer) mixer.update(delta);

  renderer.render(scene, camera);
};

const onWindowResize = () => {
  const width = window.innerWidth / props.sizeX;
  const height = window.innerHeight / props.sizeY;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
};

onMounted(async () => {
  initializeScene();
  await loadModel();

  renderer.setAnimationLoop(animate);

  // Append renderer's canvas to the ref element if not already appended
  if (!canvasRef.value.contains(renderer.domElement)) {
    canvasRef.value.appendChild(renderer.domElement);
  }

  // Set initial size
  onWindowResize();

  window.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('resize', onWindowResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('visibilitychange', handleVisibilityChange);
  window.removeEventListener('resize', onWindowResize);

  renderer.setAnimationLoop(null);

  if (currentAudioElement.value) {
    currentAudioElement.value.pause();
    currentAudioElement.value.currentTime = 0;
  }

  if (clonedModel) {
    scene.remove(clonedModel);
    clonedModel = null;
  }

  if (mixer) {
    mixer.stopAllAction();
  }
});
</script>

<template>
  <div ref="canvasRef" class="threejs-canvas" :style="canvasStyle"></div>
</template>

<style scoped>
.threejs-canvas {
  position: absolute;
  touch-action: none;
  z-index: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
  overflow: hidden;
}
</style>
