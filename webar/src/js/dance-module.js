import { EventBus } from '../js/EventBus.js';

export const danceModule = (config) => {

  let _textPanelToggle = config.textPanelToggle;
  let _loaidngEnd = config.loadingEnd;
  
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
     
    const modelFiles = [
      "https://dt-static.syrup.co.kr/starbucks/0229/hiphop2.glb",
      "https://dt-static.syrup.co.kr/starbucks/0229/dance2.glb", 
      "https://cdn.jsdelivr.net/gh/HEOJUNFO/model@main/idle.glb"
    ];

    const clock = new window.THREE.Clock()    
    const startScale = new window.THREE.Vector3(0.001, 0.001, 0.001) 
    // const endScale1 = new window.THREE.Vector3(30, 30, 30)  
    // const endScale2 = new window.THREE.Vector3(0.03, 0.03, 0.03) 
    const endScale3 = new window.THREE.Vector3(0.3, 0.3, 0.3)         
    const animationMillis = 2000                            
  
    const raycaster = new window.THREE.Raycaster()
    const tapPosition = new window.THREE.Vector2()
    let loader = null;

    window.THREE.ColorManagement.enabled = false;

    let surface ;
    let firstModel = false;
    let modelPlaced = false; 

    let modelCanvas;

    let modelMixer; 
  
    let currentModel = null;

    let preloadedModels = [];

    const removeCurrentModel = () => {
      if (currentModel !== null) {
          
          window.XR8.Threejs.xrScene().scene.remove(currentModel);
          currentModel = null;
          firstModel = false;
          modelPlaced = false;
          window.XR8.XrController.recenter()
          EventBus.emit('soundOne', 'stop')
          EventBus.emit('soundTwo', 'stop')
      }
  };

  // const changeModel = () => {
  //         // window.XR8.Threejs.xrScene().scene.remove(currentModel);
  //         // currentModel = null;  
  //         // modelPlaced = false;
  //         EventBus.emit('soundOne', 'stop')
  //         EventBus.emit('soundTwo', 'stop')
  //  };

    const initXrScene = ({scene, camera, renderer}) => {
      loader = new window.GLTFLoader(MANAGER).setCrossOrigin('anonymous').setDRACOLoader(DRACO_LOADER).setKTX2Loader(KTX2_LOADER.detectSupport(renderer)).setMeshoptDecoder(MeshoptDecoder);

      loader.load(modelFiles[0], (gltf) => {
        preloadedModels[0] = gltf;
        preloadedModels[0].scene.name = 'hiphop'
      });

      loader.load(modelFiles[1], (gltf) => {
        preloadedModels[1] = gltf;
        preloadedModels[1].scene.name = 'wop'
      });

      loader.load(modelFiles[2], (gltf) => {
        preloadedModels[2] = gltf;
        preloadedModels[2].scene.name = 'idle'
      });

      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = window.THREE.PCFSoftShadowMap
      renderer.outputColorSpace = window.THREE.SRGBColorSpace
      renderer.punctualLights = true
      renderer.toneMapping = window.THREE.LinearToneMapping
      renderer.toneMappingExposure = 1.4;
  
      const light = new window.THREE.DirectionalLight(0xffffff, 1, 100)
      light.position.set(1, 4.3, 2.5)  // default
  
      scene.add(light) 
      scene.add(new window.THREE.AmbientLight(0x404040, 10))  
  
      light.shadow.mapSize.width = 1024  
      light.shadow.mapSize.height = 1024  
      light.shadow.camera.near = 0.5  
      light.shadow.camera.far = 500 
      light.castShadow = true
  
      surface = new window.THREE.Mesh(
        new window.THREE.PlaneGeometry(100, 100, 1, 1),
        new window.THREE.ShadowMaterial({
          opacity: 0.5,
        })
      )
  
      surface.rotateX(-Math.PI / 2)
      surface.position.set(0, 0, 0)
      surface.receiveShadow = true
      scene.add(surface)
  
      camera.near = 0.1
      camera.far = 1000
      camera.position.set(0, 3, 0)

      setTimeout(() => {
        _loaidngEnd();
      }, 1000)
    }
  
    const animateIn = (model, pointX, pointZ, yDegrees,endScale) => {
      const scale = {...startScale}
      
      model.scene.rotation.set(0.0, yDegrees, 0.0)
      model.scene.position.set(pointX, 0.0, pointZ)
      model.scene.scale.set(scale.x, scale.y, scale.z)
      model.scene.traverse((o) => {
        if (o.isMesh) {
            o.castShadow = true
        }
    })
    
      window.XR8.Threejs.xrScene().scene.add(model.scene)

      if(firstModel) {
        model.scene.scale.set(endScale.x, endScale.y, endScale.z)
        return;
      }
      firstModel = true;

      new window.TWEEN.Tween(scale)
        .to(endScale, animationMillis)
        .easing(window.TWEEN.Easing.Elastic.Out) 
        .onUpdate(() => {
          model.scene.scale.set(scale.x, scale.y, scale.z)
        })
        .start()  
    }
  

    const placeObject = (pointX, pointZ) => {
      if (modelPlaced) {
        return
      }
      if(pointZ < -10){
        pointZ = -10;
      }
      modelPlaced = true;
     
      animateIn(preloadedModels[2], pointX, pointZ, 0, endScale3)
      currentModel = preloadedModels[2].scene;
      modelMixer = new window.THREE.AnimationMixer(preloadedModels[2].scene);
    
      if (preloadedModels[2].animations.length > 0) {
          const idle = modelMixer.clipAction(preloadedModels[2].animations[0]);
          idle.play();
      }
      modelCanvas.removeEventListener('touchstart', placeObjectTouchHandler, true)
      modelCanvas.addEventListener('touchstart', modelTouchHandler, true)
    }

    const modelTouchHandler = async (e) => {
    
      await window.XR8.XrController.recenter()

      const {scene, camera} = window.XR8.Threejs.xrScene()
      console.log(scene)
  
      tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
      tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
  
      raycaster.setFromCamera(tapPosition, camera)
  

      let intersects = raycaster.intersectObject(currentModel)
      let intersects2 = raycaster.intersectObject(surface)
      
     if (intersects.length >0) {
        alert('change')
      } else {
        currentModel.position.x = intersects2[0].point.x
        currentModel.position.z = intersects2[0].point.z
      }
  }

    const placeObjectTouchHandler = async (e) => {
      if (e.touches.length > 2) {
        return
      }
    
      await window.XR8.XrController.recenter()

      const {scene, camera} = window.XR8.Threejs.xrScene()
      console.log(scene)
  
      tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
      tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
  
      raycaster.setFromCamera(tapPosition, camera)
  

      let intersects = raycaster.intersectObject(surface)
      
     if (intersects.length === 1 && intersects[0].object === surface) {
          placeObject(intersects[0].point.x, intersects[0].point.z)
          _textPanelToggle(false);
      }
  }
  
    return {
      name: 'dance',
  
      onStart: ({canvas, canvasWidth, canvasHeight}) => {
        modelCanvas = canvas;
        console.log(canvasWidth, canvasHeight)
        const {scene, camera, renderer} = window.XR8.Threejs.xrScene()  // Get the 3js sceen from xr3js.
  
        initXrScene({scene, camera, renderer})
  
        canvas.addEventListener('touchstart', placeObjectTouchHandler, true)  // Add touch listener.
  
        canvas.addEventListener('touchmove', (event) => {
          event.preventDefault()
        })
  
        const animate = (time) => {
          requestAnimationFrame(animate)
          window.TWEEN.update(time)
          if (modelMixer) modelMixer.update(clock.getDelta()); 
        }
  
        animate()
  
        window.XR8.XrController.updateCameraProjectionMatrix({
          origin: camera.position,
          facing: camera.quaternion,
        })
      },
      removeCurrentModel,

    }
  }


 