<script setup>
import { ref, onMounted, onBeforeUnmount, watch, defineProps, computed } from 'vue';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { LoadingManager } from 'three/src/loaders/LoadingManager.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

import { useSoundStore } from '../../app/store/useSoundStore';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

const props = defineProps({
    top: {
        type: String,
        default: 'calc(50 * var(--vh))'
    },
    left: {
        type: String,
        default: '50%'
    },
    sizeX: {
        type: String,
        default: '5'
    },
    sizeY: {
        type: String,
        default: '5'
    },
});

const canvasStyle = computed(() => ({
    top: props.top,
    left: props.left,
    width: props.width,
    height: props.height,
}));

const { isKorean } = storeToRefs(useLanguageStore());

const canvasRef = ref(null);

const soundStore = useSoundStore();

const listener = new THREE.AudioListener();

const sound = new THREE.Audio(listener);

const audioLoader = new THREE.AudioLoader();

const koreaAudioFiles = [
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/gwangju/KOR-default.mp3',
    'https://dt-static.syrup.co.kr/G_docent/KOR_summary/KOR-default02.mp3',
    'https://dt-static.syrup.co.kr/G_docent/KOR_summary/KOR-default03.mp3'
];

const englishAudioFiles = [
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/gwangju/ENG-default01.mp3',
    'https://dt-static.syrup.co.kr/G_docent/ENG_summary/ENG-default02.mp3',
    'https://dt-static.syrup.co.kr/G_docent/ENG_summary/ENG-default03.mp3'
];

const audioFiles = isKorean.value ? koreaAudioFiles : englishAudioFiles;

const mixer = ref(null);

const soundPlay = (index) => {
    const intervalId = setInterval(() => {
        if (mixer.value) {
            mixer.value.timeScale = 1;
            clearInterval(intervalId);
            try {
                audioLoader.load(audioFiles[index], (buffer) => {
                    sound.setBuffer(buffer);
                    sound.setLoop(false);
                    sound.setVolume(soundStore.isMuted ? 0 : 0.7);
                    sound.play();
                });
            } catch (e) {
                alert('오디오 파일을 불러오는 중입니다. 잠시 후 다시 시도해주세요.', e);
            }
        }
    }, 50);
};

defineExpose({
    soundPlay,
});


sound.onEnded = () => {
    if (mixer.value) mixer.value.timeScale = 0;
};

watch(
    () => soundStore.isMuted,
    (newValue) => {
        sound.setVolume(newValue ? 0 : 0.7);
    }
);

const handleVisibilityChange = () => {
    if (document.hidden) {
        sound.stop();
        if (mixer.value) mixer.value.timeScale = 0;
    }
};

onMounted(() => {
    window.addEventListener('visibilitychange', handleVisibilityChange);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth / props.sizeX, window.innerHeight / props.sizeY);
    renderer.punctualLights = true;
    renderer.toneMapping = THREE.LinearToneMapping;
    renderer.coloSpace = THREE.SRGBColorSpace;
    renderer.toneMappingExposure = Math.pow(2, 0)

    canvasRef.value.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight('#ffffff', 1.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight('#ffffff', 2.3);
    directionalLight.position.set(0.5, 0, 0.866)
    scene.add(directionalLight);

    const MANAGER = new LoadingManager();
    const THREE_PATH = `https://unpkg.com/three@0.${THREE.REVISION}.x`;
    const DRACO_LOADER = new DRACOLoader(MANAGER).setDecoderPath(
        `${THREE_PATH}/examples/jsm/libs/draco/gltf/`,
    );
    const KTX2_LOADER = new KTX2Loader(MANAGER).setTranscoderPath(
        `${THREE_PATH}/examples/jsm/libs/basis/`,
    );

    const loader = new GLTFLoader(MANAGER)
        .setCrossOrigin('anonymous')
        .setDRACOLoader(DRACO_LOADER)
        .setKTX2Loader(KTX2_LOADER.detectSupport(renderer))
        .setMeshoptDecoder(MeshoptDecoder);

    loader.load('https://cdn.jsdelivr.net/gh/HEOJUNFO/gwangju/SK_Bird_Rig-v1.glb', (gltf) => {
        gltf.scene.scale.set(3, 3, 3);
        gltf.scene.position.set(0, -1.2, 0);
        scene.add(gltf.scene);

        mixer.value = new THREE.AnimationMixer(gltf.scene);
        gltf.animations.forEach((clip) => {
            mixer.value.clipAction(clip).setLoop(THREE.LoopRepeat);
            mixer.value.clipAction(clip).play();
            mixer.value.timeScale = 0;
        });
    });

    camera.position.y = 0;
    camera.position.z = 2;

    const animate = function () {
        requestAnimationFrame(animate);

        if (mixer.value) mixer.value.update(0.01);

        renderer.render(scene, camera);
    };

    animate();

    const onWindowResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth / props.sizeX, window.innerHeight / props.sizeY);
    };
    window.addEventListener('resize', onWindowResize);

    onBeforeUnmount(() => {
        window.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('resize', onWindowResize);

        sound.stop();
        sound.setBuffer(null);

    });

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
    width: 50%;
    height: calc(50 * var(--vh));
    overflow: hidden;
}
</style>