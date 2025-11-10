/* eslint-disable no-alert */
/* globals XR8 THREE */
export const slamModule = (config) => {

  let _cameraToggle = config.cameraToggle
  let _textPanelToggle = config.textPanelToggle

  let model
  let mixer

  const raycaster = new THREE.Raycaster()
  const tapPosition = new THREE.Vector2()
  let surface  

  const modelFiles = [
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/bear_ani_A01_1111_v001-v1.glb',
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/bear_ani_A02_1111_v001-v1.glb',
    'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/bear_ani_A03_1111_v001-v1.glb'
  ]

  let preloadedGltfs = [null, null, null]
  let currentModelIndex = 0 // Tracks the current model index

  const MANAGER = new window.THREE.LoadingManager(); 
  const REVISION = window.THREE.REVISION;
  const THREE_PATH = `https://unpkg.com/three@0.${REVISION}.x`; 

  const DRACO_LOADER = new window.DRACOLoader(MANAGER).setDecoderPath(
    `${THREE_PATH}/examples/jsm/libs/draco/gltf/`,
  );
  const KTX2_LOADER = new window.KTX2Loader(MANAGER).setTranscoderPath(
    `${THREE_PATH}/examples/jsm/libs/basis/`,
  );

  const MeshoptDecoder = window.MeshoptDecoder;
  
  const clock = new THREE.Clock()
  let loader = null;


  const initXrScene = ({scene, camera, renderer}) => {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap

    renderer.outputColorSpace = window.THREE.SRGBColorSpace
    renderer.punctualLights = true
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1
    renderer.outputEncoding = THREE.sRGBEncoding

    loader = new window.GLTFLoader(MANAGER)
      .setCrossOrigin('anonymous')
      .setDRACOLoader(DRACO_LOADER)
      .setKTX2Loader(KTX2_LOADER.detectSupport(renderer))
      .setMeshoptDecoder(MeshoptDecoder);
  
    const ambientLight = new THREE.AmbientLight(0xffffff, 2)
    scene.add(ambientLight)
  
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1, 100)
    directionalLight.position.set(5, 10, 5)
    directionalLight.shadow.mapSize.width = 1024  
    directionalLight.shadow.mapSize.height = 1024  
    directionalLight.shadow.camera.near = 0.5  
    directionalLight.shadow.camera.far = 500
    directionalLight.castShadow = true
    scene.add(directionalLight)


    surface = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100, 1, 1),
      new THREE.ShadowMaterial({
        opacity: 0.5,
      })
    )
  
    surface.rotateX(-Math.PI / 2)
    surface.position.set(0, 0, 0)
    surface.receiveShadow = true
    scene.add(surface)
  
    camera.position.set(0, 2, 2)
  }
  
  const placeObject = (pointX, pointZ) => {
    _textPanelToggle(false)
    _cameraToggle(true)

    // Remove existing model if present
    if (model) {
      XR8.Threejs.xrScene().scene.remove(model)
      model = null
      mixer = null
    }

    // Ensure the current index is within bounds
    if (currentModelIndex >= preloadedGltfs.length) {
      currentModelIndex = 0
    }

    const selectedGltf = preloadedGltfs[currentModelIndex]

    if (!selectedGltf) {
      console.warn('Selected model is not loaded yet.')
      return
    }

    model = window.SkeletonUtils.clone(selectedGltf.scene)
    model.scale.set(1.5, 1.5, 1.5)

    model.position.set(pointX, 0, pointZ)
    mixer = new THREE.AnimationMixer(model)
    selectedGltf.animations.forEach((clip) => {
      mixer.clipAction(clip.optimize()).play()
    })

    XR8.Threejs.xrScene().scene.add(model)

    // Update the index for the next model
    currentModelIndex = (currentModelIndex + 1) % preloadedGltfs.length
  }

  const removeAllModels = () => {
    if (!model) {
      return
    }
    XR8.Threejs.xrScene().scene.remove(model)
    model = null
    mixer = null
    _cameraToggle(false)
  
    setTimeout(() => {
      _textPanelToggle(true);
    }, 1000);
  };

  const placeObjectTouchHandler = (e) => {
    if (e.touches.length === 2) {
      XR8.XrController.recenter()
    }

    if (e.touches.length > 2) {
      return
    }
    XR8.XrController.recenter()
    const { camera } = XR8.Threejs.xrScene()

    tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
    tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1

    raycaster.setFromCamera(tapPosition, camera)

    const intersects = raycaster.intersectObject(surface)

    if (intersects.length === 1 && intersects[0].object === surface) {
      placeObject(intersects[0].point.x, intersects[0].point.z)
    }
  }

  return {
    name: 'threejsinitscene',

    onStart: ({canvas}) => {
      const {scene, camera, renderer} = XR8.Threejs.xrScene() 

      initXrScene({scene, camera, renderer})  

      // Preload all models
      modelFiles.forEach((file, index) => {
        loader.load(file, (gltf) => {
          gltf.scene.traverse((child) => {
            child.frustumCulled = false
            if (child.isMesh) {
              child.castShadow = true
            }
          })
          preloadedGltfs[index] = gltf
        }, undefined, (error) => {
          console.error(`Error loading model ${file}:`, error)
        })
      })

      canvas.addEventListener('touchstart', placeObjectTouchHandler, true)

      canvas.addEventListener('touchmove', (event) => {
        event.preventDefault()
      })

      XR8.XrController.updateCameraProjectionMatrix(
        {origin: camera.position, facing: camera.quaternion}
      )

      _textPanelToggle(true)
    },
    onUpdate: () => {
      if (!mixer) {
        return
      }
      const delta = clock.getDelta()
      mixer.update(delta)
    },
    removeAllModels,
  }
}

