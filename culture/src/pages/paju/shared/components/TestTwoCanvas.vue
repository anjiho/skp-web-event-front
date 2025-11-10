<script setup>
import { ref, onMounted, onBeforeUnmount, defineProps, computed } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import { useModelStore } from '../lib/useModelStore';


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

const mixer = ref(null);
const animations = ref(null);
const action = ref(null);
const controls = ref(null);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: false });

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth / props.sizeX, window.innerHeight / props.sizeY);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.punctualLights = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;

const ambientLight = new THREE.AmbientLight('#ffffff', 1.7);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight('#ffffff', 2.3);
directionalLight.position.set(0.5, 0, 0.866);
scene.add(directionalLight);

const modelStore = useModelStore();
const { loadModel, getClonedModel, getCloneAnimation } = modelStore;

// Sparkles Effect Setup
let sparkles;
let sparklesMaterial;
let sparklesGeometry;
let sparklesUniforms;

const createSparkles = () => {
  const count = 20; // Number of particles
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const noises = new Float32Array(count * 3);
  const opacities = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 6; // X
    positions[i * 3 + 1] = Math.random() * 6; // Y
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6; // Z

    sizes[i] = 12 + Math.random() * 4;

    const brightColors = [
      { r: 1.0, g: 0.0, b: 0.0 }, // Bright Red
      { r: 0.0, g: 0.0, b: 1.0 }, // Bright Green
      { r: 1.0, g: 1.0, b: 0.0 }, // Bright Yellow
    ];

    // Set default color
    colors[i * 3] = brightColors[0].r; // R
    colors[i * 3 + 1] = brightColors[0].g; // G
    colors[i * 3 + 2] = brightColors[0].b; // B

    speeds[i] = 4;
    noises[i * 3] = 1.0;
    noises[i * 3 + 1] = 1.0;
    noises[i * 3 + 2] = 1.0;
    opacities[i] = 1.0;
  }

  sparklesGeometry = new THREE.BufferGeometry();
  sparklesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  sparklesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  sparklesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  sparklesGeometry.setAttribute('speed', new THREE.BufferAttribute(speeds, 1));
  sparklesGeometry.setAttribute('noise', new THREE.BufferAttribute(noises, 3));
  sparklesGeometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

  sparklesUniforms = {
    time: { value: 0 },
    pixelRatio: { value: window.devicePixelRatio },
  };

  sparklesMaterial = new THREE.ShaderMaterial({
    uniforms: sparklesUniforms,
    vertexShader: `
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPosition = projectionMatrix * viewPosition;
          gl_Position = projectionPosition;
          gl_PointSize = size * 25.0 * pixelRatio;
          gl_PointSize *= (1.0 / -viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,
    fragmentShader: `
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float t = 1.0 - distanceToCenter * 2.0;
          t = clamp(t, 0.0, 1.0);
          vec3 color = mix(vColor, vec3(1.0, 1.0, 1.0), t);
          float strength = t;
          gl_FragColor = vec4(color, strength * vOpacity);
        }
      `,
    transparent: true,
    depthWrite: false,
  });

  sparkles = new THREE.Points(sparklesGeometry, sparklesMaterial);
  sparkles.position.set(0, 0, 0);
  scene.add(sparkles);
};

const animate = () => {
  requestAnimationFrame(animate);

  controls.value.update();

  if (mixer.value) mixer.value.update(0.01);

  if (sparklesUniforms) {
    sparklesUniforms.time.value += 0.01;
  }

  renderer.render(scene, camera);
};

const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth / props.sizeX, window.innerHeight / props.sizeY);

  if (sparklesUniforms) {
    sparklesUniforms.pixelRatio.value = window.devicePixelRatio;
  }
};

onMounted(async () => {
  try {
    await loadModel(props.modelId);

    const clonedModel = getClonedModel(props.modelId);
    if (clonedModel) {
      clonedModel.scale.set(0.65, 0.65, 0.65);
      clonedModel.position.set(0, 0, 0);
      scene.add(clonedModel);

      clonedModel.traverse((child) => {
        if (child.material) {
          if (child.material.name.includes('Leaf')) {
            // child.material.color = new THREE.Color(0xff0000);
          }
        }
      });

      mixer.value = new THREE.AnimationMixer(clonedModel);
      animations.value = getCloneAnimation(props.modelId);

      animations.value.forEach((clip) => {
        action.value = mixer.value.clipAction(clip);
        action.value.setLoop(THREE.LoopRepeat);
        action.value.play();
        mixer.value.timeScale = 1;
      });
    }
  } catch (err) {
    console.error('모델 로드 실패:', err);
  }


  camera.position.y = 2;
  camera.position.z = 2;

  window.addEventListener('resize', onWindowResize);

  canvasRef.value.appendChild(renderer.domElement);

  createSparkles();

  controls.value = new OrbitControls(camera, renderer.domElement);
  controls.value.enableDamping = true;
  controls.value.dampingFactor = 0.05;

  animate();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onWindowResize);

  if (mixer.value) {
    action.value.stop();
  }
});

</script>
<template>
  <div ref="canvasRef" class="threejs-canvas" :style="canvasStyle"></div>
</template>

<style scoped>
.threejs-canvas {
  position: absolute;
  z-index: 1;
  transform: translate(-50%, -50%);
  overflow: hidden;
}
</style>