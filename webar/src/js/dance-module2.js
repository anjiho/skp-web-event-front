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
      "https://dt-static.syrup.co.kr/starbucks/0311/hiphop4.glb",
      "https://dt-static.syrup.co.kr/starbucks/0229/dance2.glb", 
    ];

    const clock = new window.THREE.Clock()    
    const startScale = new window.THREE.Vector3(0.001, 0.001, 0.001) 
    const endScale1 = new window.THREE.Vector3(0.28, 0.28, 0.28)  
    const endScale2 = new window.THREE.Vector3(0.03, 0.03, 0.03)          
    const animationMillis = 2000                            
  
    const raycaster = new window.THREE.Raycaster()
    const tapPosition = new window.THREE.Vector2()
    let loader = null;

    window.THREE.ColorManagement.enabled = false;

    let surface ;
    let firstModel = false;
    let modelPlaced = false; 

    let modelMixer; 
  
    let currentModel = null;

    let preloadedModels = [];

    let inDom = false
    const observer = new MutationObserver(() => {
      if (document.querySelector('.prompt-box-8w')) {
        if (!inDom) {
          document.querySelector('.prompt-box-8w').style.backgroundColor = 'white'
          document.querySelector('.prompt-box-8w p').innerHTML = '<strong>AR 서비스는 기기 모션 센서에</strong><br/><br/>대한 액세스가 필요합니다.'
          document.querySelector('.prompt-box-8w p').style.color = 'black'                  

          document.querySelector('.prompt-button-8w').innerHTML = ''
          document.querySelector('.prompt-button-8w').style.width = '111px';
          document.querySelector('.prompt-button-8w').style.height = '48px';
          document.querySelector('.prompt-button-8w').style.marginLeft = '10%';
          document.querySelector('.prompt-button-8w').style.backgroundImage = "url('https://cdn.jsdelivr.net/gh/HEOJUNFO/model@main/btn2.png')";
          document.querySelector('.prompt-button-8w').style.backgroundSize = '111px 48px';
          document.querySelector('.prompt-button-8w').style.backgroundRepeat = 'no-repeat';
          document.querySelector('.prompt-button-8w').style.backgroundColor = 'white';

          document.querySelector('.button-primary-8w').innerHTML = ''
          document.querySelector('.button-primary-8w').style.width = '111px';
          document.querySelector('.button-primary-8w').style.height = '48px';
          document.querySelector('.button-primary-8w').style.backgroundImage = "url('https://cdn.jsdelivr.net/gh/HEOJUNFO/model@main/btn.png')";
          document.querySelector('.button-primary-8w').style.backgroundSize = '111px 48px';
          document.querySelector('.button-primary-8w').style.backgroundRepeat = 'no-repeat';
          document.querySelector('.button-primary-8w').style.backgroundColor = 'white'

          document.getElementById('requestingCameraPermissions').style.display = 'none';                                    
        }
        inDom = true
      } else if (inDom) {
        inDom = false
        observer.disconnect()
      }
    })
    observer.observe(document.body, {childList: true})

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

  const changeModel = () => {
          window.XR8.Threejs.xrScene().scene.remove(currentModel);
          currentModel = null;  
          modelPlaced = false;
          EventBus.emit('soundOne', 'stop')
          EventBus.emit('soundTwo', 'stop')
   };

    const initXrScene = ({scene, camera, renderer}) => {
      loader = new window.GLTFLoader(MANAGER).setCrossOrigin('anonymous').setDRACOLoader(DRACO_LOADER).setKTX2Loader(KTX2_LOADER.detectSupport(renderer)).setMeshoptDecoder(MeshoptDecoder);

      loader.load(modelFiles[0], (gltf) => {
        preloadedModels[0] = gltf;
        preloadedModels[0].scene.name = 'hiphop'
        preloadedModels[0].scene.traverse((o) => {
          if (o.isMesh) {
              const oldMaterial = o.material;
            o.material = new window.THREE.MeshStandardMaterial({
            color: oldMaterial.color,
            map: oldMaterial.map,
            alphaMap: oldMaterial.alphaMap,
            bumpMap: oldMaterial.bumpMap,
            normalMap: oldMaterial.normalMap,
            displacementMap: oldMaterial.displacementMap,
            roughnessMap: oldMaterial.roughnessMap,
            metalnessMap: oldMaterial.metalnessMap,
            emissive: oldMaterial.emissive,
            emissiveMap: oldMaterial.emissiveMap,
            emissiveIntensity: oldMaterial.emissiveIntensity,
            });
          }
        });
      });

      loader.load(modelFiles[1], (gltf) => {
        preloadedModels[1] = gltf;
        preloadedModels[1].scene.name = 'wop'
      });

      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = window.THREE.PCFSoftShadowMap
      renderer.outputColorSpace = window.THREE.SRGBColorSpace
      renderer.punctualLights = true
      renderer.toneMapping = window.THREE.LinearToneMapping
      renderer.toneMappingExposure = 1.6;
  
      const light = new window.THREE.DirectionalLight(0xffffff, 1, 100)
      light.position.set(1, 4.3, 4.5)  // default
  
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
      const randomModelFile = preloadedModels[Math.floor(Math.random() * preloadedModels.length)];

      if(randomModelFile.scene.name === 'hiphop'){
          EventBus.emit('soundOne', 'play')
       }
        else if(randomModelFile.scene.name === 'wop'){
            EventBus.emit('soundTwo', 'play')      
        }

      if(randomModelFile.scene.name === 'hiphop'){
      animateIn(randomModelFile, pointX, pointZ, 0,endScale1)
    }
      else if(randomModelFile.scene.name === 'wop'){
        animateIn(randomModelFile, pointX, pointZ, 0, endScale2)
      }
      currentModel = randomModelFile.scene;
      modelMixer = new window.THREE.AnimationMixer(randomModelFile.scene);
    
      if (randomModelFile.animations.length > 0) {
          if(randomModelFile.scene.name === 'hiphop'){
          const action = modelMixer.clipAction(randomModelFile.animations[1]);
          action.play();
          }
          else if(randomModelFile.scene.name === 'wop'){
            const action = modelMixer.clipAction(randomModelFile.animations[0]);
            action.play();
          }
      }
    }

    const placeObjectTouchHandler = async (e) => {
      if (e.touches.length > 2) {
        return
      }
      if (modelPlaced) {
          changeModel();
      }

      await window.XR8.XrController.recenter()

      setTimeout(() => {
      const {scene, camera} = window.XR8.Threejs.xrScene()
      console.log(scene)
  
      tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
      tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
  
      raycaster.setFromCamera(tapPosition, camera)
  
      const intersects = raycaster.intersectObject(surface)
   
      if (intersects.length === 1 && intersects[0].object === surface) {
        try{
          placeObject(intersects[0].point.x, intersects[0].point.z)
        }
        catch(e){
          alert(e)
        }
          _textPanelToggle(false);
          
      }
    },500)
    }
  
    return {
      name: 'dance',
  
      onStart: ({canvas, canvasWidth, canvasHeight}) => {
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


 