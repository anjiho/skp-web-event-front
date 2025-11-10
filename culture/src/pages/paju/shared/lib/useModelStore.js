import { defineStore } from 'pinia';
import { ref } from 'vue';
import { WebGLRenderer,REVISION} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { LoadingManager } from 'three/src/loaders/LoadingManager.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

export const useModelStore = defineStore('model', () => {
  const models = ref({}); 
  const loading = ref({});
  const errors = ref({});
  const isModelLoaded = ref(false);

  // modelId와 URL 매핑
  const modelUrls = {
    'bearModel': 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/Bear_Hello_02-v1.glb',
    'otterModel': 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/Otter_1_2-v2.glb',
    'bearBlue' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Bear_Blue.glb',
    'bearGreen' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Bear_Green.glb',
    'bearRed' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Bear_Red.glb',
    'bearYellow' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Bear_Yello.glb',
    'catBlue' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Cat_Blue.glb',
    'catGreen' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Cat_Green.glb',
    'catRed' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Cat_Red.glb',
    'catYellow' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Cat_Yello.glb',
    'rabbitBlue' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Rabbit_Blue.glb',
    'rabbitGreen' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Rabbit_Green.glb',
    'rabbitRed' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Rabbit_Red.glb',
    'rabbitYellow' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/BOY_Rabbit_Yello.glb',
    'sphere' : 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/sphere.glb',
  };

  const MANAGER = new LoadingManager();
  const THREE_PATH = `https://unpkg.com/three@0.${REVISION}.x/`;
  const DRACO_LOADER = new DRACOLoader(MANAGER).setDecoderPath(`${THREE_PATH}examples/jsm/libs/draco/gltf/`);
  const KTX2_LOADER = new KTX2Loader(MANAGER).setTranscoderPath(`${THREE_PATH}examples/jsm/libs/basis/`);

  // Create a single renderer instance for detecting support
  const rendererForSupport = new WebGLRenderer();
  KTX2_LOADER.detectSupport(rendererForSupport);

  // Initialize the GLTFLoader with the loaders
  const loader = new GLTFLoader(MANAGER)
    .setCrossOrigin('anonymous')
    .setDRACOLoader(DRACO_LOADER)
    .setKTX2Loader(KTX2_LOADER)
    .setMeshoptDecoder(MeshoptDecoder);

  const preLoadAllModels = async () => {
    const modelIds = Object.keys(modelUrls);
    await Promise.all(modelIds.map((modelId) => loadModel(modelId)));
    isModelLoaded.value = true;
  };

  const loadModel = async (modelId) => {
    if (models.value[modelId]) return models.value[modelId];
    loading.value[modelId] = true;

    const url = modelUrls[modelId];
    if (!url) {
      const error = new Error(`No URL found for model ID: ${modelId}`);
      errors.value[modelId] = error;
      loading.value[modelId] = false;
      throw error;
    }

    return new Promise((resolve, reject) => {
      loader.load(
        url,
        (loadedGltf) => {
          models.value[modelId] = loadedGltf;
          loading.value[modelId] = false;
          resolve(loadedGltf);
        },
        undefined,
        (err) => {
          errors.value[modelId] = err;
          loading.value[modelId] = false;
          reject(err);
        }
      );
    });
  };

  const getClonedModel = (modelId) => {
    if (!models.value[modelId]) return null;
    return SkeletonUtils.clone(models.value[modelId].scene);
  };

  const getCloneAnimation = (modelId) => {
    if (!models.value[modelId]) return null;
    return models.value[modelId].animations;
  };

  return {isModelLoaded, models, loading, errors, loadModel, getClonedModel, getCloneAnimation,preLoadAllModels };
});
