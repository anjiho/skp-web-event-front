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
  modelTwoSize: {
    type: String,
    default: '1.4',
  },
  modelTwoId: {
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
let mixer2 = null;
let animations2 = null;
let action2 = null;
let clonedModel2 = null;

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
    audioElement.play().then(() => {
      currentAudioElement.value = audioElement;
    }).catch((error) => {
      if (error.name !== 'AbortError') {
        console.error('오디오 재생 중 오류:', error);
        alert('오디오 재생 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      }
    });
    if (mixer2) {
      action2.play();
    }
    audioElement.onended = () => {
      if (mixer2) action2.stop();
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
  if (mixer2) {
    action2.stop();
  }
};

const animationPlay = () => {
  if (mixer) {
    action.play();
  }
};

defineExpose({
  soundPlay,
  soundStop,
  animationPlay,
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
  camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 10); // Set aspect ratio to 1; we'll update it later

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

const loadModels = async () => {
  const modelStore = useModelStore();
  const { getClonedModel, getCloneAnimation } = modelStore;

  try {
    clonedModel = getClonedModel(props.modelId);
    if (clonedModel) {
      clonedModel.scale.set(
        props.modelSize,
        props.modelSize,
        props.modelSize
      );
      clonedModel.position.set(-0.25, 0, 0);
      clonedModel.rotation.y = 0.2;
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

  try {
    clonedModel2 = getClonedModel(props.modelTwoId);
    if (clonedModel2) {
      clonedModel2.scale.set(
        props.modelTwoSize,
        props.modelTwoSize,
        props.modelTwoSize
      );
      clonedModel2.position.set(0.25, 0, 0);
      clonedModel2.rotation.y = -0.2;
      scene.add(clonedModel2);

      mixer2 = new AnimationMixer(clonedModel2);
      animations2 = getCloneAnimation(props.modelTwoId);

      animations2.forEach((clip) => {
        action2 = mixer2.clipAction(clip);
        action2.setLoop(LoopRepeat);
        mixer2.timeScale = 1;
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
  if (mixer2) mixer2.update(delta);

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
  await loadModels();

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

  if (clonedModel2) {
    scene.remove(clonedModel2);
    clonedModel2 = null;
  }

  if (mixer) {
    mixer.stopAllAction();
  }

  if (mixer2) {
    mixer2.stopAllAction();
  }
});
</script>

<template>
  <div :style="canvasStyle" ref="canvasRef" class="threejs-canvas"></div>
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
