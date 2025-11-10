<script setup>
import { ref, onMounted, onBeforeUnmount, defineProps, computed } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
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
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  1,
  100
);
const BLOOM_SCENE = 1;
const bloomLayer = new THREE.Layers();
bloomLayer.set(BLOOM_SCENE);
const params = {
  threshold: 0,
  strength: 1.5,
  radius: 0.5,
  exposure: 0.5
};
const darkMaterial = new THREE.MeshBasicMaterial({ color: 'black' });
const materials = {};
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(
  window.innerWidth / props.sizeX,
  window.innerHeight / props.sizeY
);
renderer.toneMapping = THREE.LinearToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMappingExposure = Math.pow(2, 0);
const renderScene = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
bloomPass.threshold = params.threshold;
bloomPass.strength = params.strength;
bloomPass.radius = params.radius;
const bloomComposer = new EffectComposer(renderer);
bloomComposer.renderToScreen = false;
bloomComposer.addPass(renderScene);
bloomComposer.addPass(bloomPass);
const mixPass = new ShaderPass(
  new THREE.ShaderMaterial({
    uniforms: {
      baseTexture: { value: null },
      bloomTexture: { value: bloomComposer.renderTarget2.texture }
    },
    vertexShader: `
     varying vec2 vUv;
			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}
    `,
    fragmentShader: `
     uniform sampler2D baseTexture;
			uniform sampler2D bloomTexture;
			varying vec2 vUv;
			void main() {
				gl_FragColor = ( texture2D( baseTexture, vUv ) + vec4( 1.0 ) * texture2D( bloomTexture, vUv ) );
			}
    `,
    defines: {}
  }), 'baseTexture'
);
mixPass.needsSwap = true;
const outputPass = new OutputPass();
const finalComposer = new EffectComposer(renderer);
finalComposer.addPass(renderScene);
finalComposer.addPass(mixPass);
finalComposer.addPass(outputPass);
function darkenNonBloomed(obj) {
  if (obj.isMesh && bloomLayer.test(obj.layers) === false) {
    materials[obj.uuid] = obj.material;
    obj.material = darkMaterial;
  }
}
function restoreMaterial(obj) {
  if (materials[obj.uuid]) {
    obj.material = materials[obj.uuid];
    delete materials[obj.uuid];
  }
}
const ambientLight = new THREE.AmbientLight('#ffffff', 1.7);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight('#ffffff', 2.3);
directionalLight.position.set(0.5, 0, 0.866);
scene.add(directionalLight);
const modelStore = useModelStore();
const { loadModel, getClonedModel, getCloneAnimation } = modelStore;
const animate = () => {
  requestAnimationFrame(animate);
  if (mixer.value) mixer.value.update(0.01);
  controls.value.update(); // OrbitControls 업데이트
  scene.traverse(darkenNonBloomed);
  bloomComposer.render();
  scene.traverse(restoreMaterial);
  // 최종 컴포저 렌더링
  finalComposer.render();
};
const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(
    window.innerWidth / props.sizeX,
    window.innerHeight / props.sizeY
  );
  bloomComposer.setSize(
    window.innerWidth / props.sizeX,
    window.innerHeight / props.sizeY
  );
  finalComposer.setSize(
    window.innerWidth / props.sizeX,
    window.innerHeight / props.sizeY
  );
};
onMounted(async () => {
  try {
    await loadModel(props.modelId);
    const clonedModel = getClonedModel(props.modelId);
    if (clonedModel) {
      clonedModel.scale.set(
        props.modelSize,
        props.modelSize,
        props.modelSize
      );
      clonedModel.position.set(0, 0, 0);
      scene.add(clonedModel);
      clonedModel.traverse((child) => {
        if (child.material) {
          // 필요에 따라 추가 설정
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
  // 물방울 모양 정의
  const waterDropShape = new THREE.Shape();
  // 물방울의 크기 조절
  const dropWidth = 0.1;
  const dropHeight = 0.15;
  waterDropShape.moveTo(0, 0);
  // 왼쪽 곡선 (y-좌표 반전)
  waterDropShape.bezierCurveTo(
    -dropWidth / 2, -dropHeight / 2,   // 왼쪽 제어점
    -dropWidth / 2, -dropHeight,       // 왼쪽 상단 제어점
    0, -dropHeight                      // 왼쪽 상단 끝점
  );
  // 오른쪽 곡선 (y-좌표 반전)
  waterDropShape.bezierCurveTo(
    dropWidth / 2, -dropHeight,        // 오른쪽 상단 제어점
    dropWidth / 2, -dropHeight / 2,    // 오른쪽 제어점
    0, 0                                // 시작점으로 돌아감
  );
  // 경로 닫기
  waterDropShape.closePath();
  // Extrude 설정을 사용하여 3D 지오메트리 생성
  const extrudeSettingsWaterDrop = { depth: 0.02, bevelEnabled: false };
  const geometryWaterDrop = new THREE.ExtrudeGeometry(waterDropShape, extrudeSettingsWaterDrop);
  // 색상 설정 (파란색)
  const waterDropColor = new THREE.Color();
  waterDropColor.setHSL(0.6, 1.0, 0.1); // 파란색 HSL 값

  // 머티리얼 생성
  const materialWaterDrop = new THREE.MeshBasicMaterial({ color: waterDropColor });
  // 메쉬 생성
  const waterDrop = new THREE.Mesh(geometryWaterDrop, materialWaterDrop);
  waterDrop.position.set(0.5, 0.5, 0.5); // 원하는 위치로 설정
  waterDrop.layers.enable(BLOOM_SCENE);
  scene.add(waterDrop);
  // 별 모양 정의
  const starShape = new THREE.Shape();
  const outerRadius = 0.1; // 외부 반지름
  const innerRadius = 0.05; // 내부 반지름
  const numPoints = 5; // 별의 꼭짓점 수
  for (let i = 0; i < 2 * numPoints; i++) {
    const angle = (i / (2 * numPoints)) * Math.PI * 2;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) {
      starShape.moveTo(x, y);
    } else {
      starShape.lineTo(x, y);
    }
  }
  starShape.closePath();
  // Extrude 설정을 사용하여 3D 지오메트리 생성
  const extrudeSettings = { depth: 0.02, bevelEnabled: false };
  const geometry = new THREE.ExtrudeGeometry(starShape, extrudeSettings);
  // 색상 설정
  const starColor = new THREE.Color();
  starColor.setHSL(0.16, 1.0, 0.1);
  // 머티리얼 생성
  const material = new THREE.MeshBasicMaterial({ color: starColor });
  // 메쉬 생성
  const star = new THREE.Mesh(geometry, material);
  star.position.set(0, 0.5, 0.5);
  star.layers.enable(BLOOM_SCENE);
  scene.add(star);
  const heartShape = new THREE.Shape();
  // 하트의 크기 조절
  const heartWidth = 0.2;
  const heartHeight = 0.2;
  heartShape.moveTo(0, 0.01);
  // 왼쪽 곡선
  heartShape.bezierCurveTo(
    -heartWidth / 2, heartHeight / 2,     // 왼쪽 제어점 (y 반전)
    -heartWidth / 2, -heartHeight / 3,    // 왼쪽 상단 제어점 (y 반전)
    0, -heartHeight / 2                    // 왼쪽 상단 끝점 (y 반전)
  );
  // 오른쪽 곡선
  heartShape.bezierCurveTo(
    heartWidth / 2, -heartHeight / 3,     // 오른쪽 상단 제어점 (y 반전)
    heartWidth / 2, heartHeight / 2,      // 오른쪽 제어점 (y 반전)
    0, 0.01                                // 하트의 상단 끝점으로 돌아감
  );
  // 경로 닫기
  heartShape.closePath();
  // Extrude 설정을 사용하여 3D 지오메트리 생성
  const extrudeSettingsHeart = { depth: 0.02, bevelEnabled: false };
  const geometryHeart = new THREE.ExtrudeGeometry(heartShape, extrudeSettingsHeart);
  // 색상 설정
  const heartColor = new THREE.Color();
  heartColor.setHSL(0, 1.0, 0.1);
  // 머티리얼 생성
  const materialHeart = new THREE.MeshBasicMaterial({ color: heartColor });
  // 메쉬 생성
  const heart = new THREE.Mesh(geometryHeart, materialHeart);
  heart.position.set(-0.5, 0.5, 0.5);
  heart.layers.enable(BLOOM_SCENE);
  scene.add(heart);
  camera.position.y = props.modelSize;
  camera.position.z = 2;
  window.addEventListener('resize', onWindowResize);
  canvasRef.value.appendChild(renderer.domElement);
  renderer.domElement.style.pointerEvents = 'auto'; // 캔버스에 마우스 이벤트 활성화
  controls.value = new OrbitControls(camera, renderer.domElement);
  controls.value.enableDamping = true; // 부드러운 감속 효과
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
  width: 100vw;
  height: 100vh;
  position: absolute;
  touch-action: none;
  z-index: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
  overflow: hidden;
}
</style>