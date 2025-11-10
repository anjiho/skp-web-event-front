/* eslint-disable no-alert */
/* globals XR8 THREE */

export const slamModule = (config) => {
  
  let _textPanelToggle = config.textPanelToggle;
  let _cameraToggle = config.cameraToggle;

  const models = []; 
  const raycaster = new THREE.Raycaster();
  const tapPosition = new THREE.Vector2();
  let surface;
  let actions = [];

  const modelFile1 = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/plant_02-v1.glb';
  const modelFile2 = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/flower_02_v001-v2.glb';

  const MANAGER = new window.THREE.LoadingManager();
  const REVISION = window.THREE.REVISION;
  const THREE_PATH = `https://unpkg.com/three@0.${REVISION}.x`;

  const DRACO_LOADER = new window.DRACOLoader(MANAGER).setDecoderPath(
    `${THREE_PATH}/examples/jsm/libs/draco/gltf/`
  );
  const KTX2_LOADER = new window.KTX2Loader(MANAGER).setTranscoderPath(
    `${THREE_PATH}/examples/jsm/libs/basis/`
  );

  const MeshoptDecoder = window.MeshoptDecoder;

  const clock = new THREE.Clock();
  let loader = null;

  let currentModelIndex = 0;
  const modelFiles = [modelFile1, modelFile2];
  const preloadedGltfs = [];

  const initXrScene = ({ scene, camera, renderer }) => {
    renderer.outputColorSpace = window.THREE.SRGBColorSpace;
    renderer.punctualLights = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.outputEncoding = THREE.sRGBEncoding;

    loader = new window.GLTFLoader(MANAGER)
      .setCrossOrigin('anonymous')
      .setDRACOLoader(DRACO_LOADER)
      .setKTX2Loader(KTX2_LOADER.detectSupport(renderer))
      .setMeshoptDecoder(MeshoptDecoder);

    const ambientLight = new THREE.AmbientLight(0xffffff, 2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1, 100);
    directionalLight.position.set(5, 10, 5) 
    scene.add(directionalLight);

    surface = new THREE.Mesh(
      new THREE.PlaneGeometry(1000, 1000, 1, 1),
      new THREE.ShadowMaterial({ opacity: 0.5 })
    );

    surface.rotateX(-Math.PI / 2);
    surface.position.set(0, 0, 0);
    scene.add(surface);

    camera.position.set(0, 2, 2);
  };

  const preloadModels = () => {
    modelFiles.forEach((file, index) => {
      loader.load(file, (gltf) => {
        gltf.scene.traverse((child) => {
          child.frustumCulled = false;
        });
        preloadedGltfs[index] = gltf;
        console.log(`Model ${index + 1} preloaded successfully.`);
      }, undefined, (error) => {
        console.error(`Error loading model ${index + 1}:`, error);
      });
    });
  };

  const placeObject = (pointX, pointZ) => {
    if (!preloadedGltfs[currentModelIndex]) {
      console.warn('Selected model is not loaded yet.');
      return;
    }

    _textPanelToggle(false);
    _cameraToggle(true);

    const gltf = preloadedGltfs[currentModelIndex];
    const model = window.SkeletonUtils.clone(gltf.scene);
    if(currentModelIndex === 0) {
      model.scale.set(0.5, 0.5, 0.5);
    }
    else{
    model.scale.set(1, 1, 1);
    }
    model.position.set(pointX, 0, pointZ);

    const mixer = new THREE.AnimationMixer(model);
    gltf.animations.forEach((clip) => {
      let action = mixer.clipAction(clip.optimize());
      action.setLoop(THREE.LoopOnce);
      action.clampWhenFinished = true;
      action.play();

      actions.push(action);
    });

    model.userData.mixer = mixer; 

    XR8.Threejs.xrScene().scene.add(model);
    models.push(model); 

    currentModelIndex = (currentModelIndex + 1) % modelFiles.length;
  };

  const removeAllModels = () => {
    if (actions && actions.length > 0) {
      actions.forEach((action) => action.stop());
      actions.forEach((action) => action.reset());
    }
    const { scene } = XR8.Threejs.xrScene();
    models.forEach((model) => {
      scene.remove(model);
    });
    models.length = 0; // Clear the models array

    _cameraToggle(false);
    setTimeout(() => {
      _textPanelToggle(true);
    }, 1000);
  };

  const placeObjectTouchHandler = (e) => {
    if (e.touches.length === 2) {
      XR8.XrController.recenter();
      return;
    }

    if (e.touches.length > 2) {
      return;
    }

    const { camera } = XR8.Threejs.xrScene();

    tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
    tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(tapPosition, camera);

    const intersects = raycaster.intersectObject(surface);

    if (intersects.length === 1 && intersects[0].object === surface) {
      placeObject(intersects[0].point.x, intersects[0].point.z);
    }
  };

  return {
    name: 'threejsinitscene',

    onStart: ({ canvas }) => {
      const { scene, camera, renderer } = XR8.Threejs.xrScene(); 

      initXrScene({ scene, camera, renderer }); 

      preloadModels();

      canvas.addEventListener('touchstart', placeObjectTouchHandler, true);

      canvas.addEventListener('touchmove', (event) => {
        event.preventDefault();
      });

      XR8.XrController.updateCameraProjectionMatrix({
        origin: camera.position,
        facing: camera.quaternion,
      });

      _textPanelToggle(true);
    },
    onUpdate: () => {
      const delta = clock.getDelta();
      models.forEach((model) => {
        if (model.userData.mixer) {
          model.userData.mixer.update(delta);
        }
      });
    },
    onDetach: () => {
      removeAllModels();
    },
    removeAllModels,
  };
};

