import { EventBus } from '../js/EventBus.js';

export const placegroundScenePipelineModule = (config) => {

  let _textPanelToggle = config.textPanelToggle;
  let _textPanelToggle2 = config.textPanelToggle2;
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

    const modelFile = "https://dt-static.syrup.co.kr/starbucks/0311/cherry_blossom4.glb" 
    const modelFile2 = "https://dt-static.syrup.co.kr/starbucks/0311/act111.glb" 
    const modelFile3 = "https://dt-static.syrup.co.kr/starbucks/0311/act22.glb" 
    const clock = new window.THREE.Clock() 
    const clock2 = new window.THREE.Clock()    
    const clock3 = new window.THREE.Clock() 
    const clock4 = new window.THREE.Clock()
    const clock5 = new window.THREE.Clock()  
    const clock6 = new window.THREE.Clock()
    const clock7 = new window.THREE.Clock()
    const touchClock = new window.THREE.Clock()
    const startScale = new window.THREE.Vector3(0.01, 0.01, 0.01) 
    const endScale1 = new window.THREE.Vector3(0.4, 0.4, 0.4) 
    const endScale2 = new window.THREE.Vector3(0.25, 0.25, 0.25)   
    const endScale3 = new window.THREE.Vector3(0.3, 0.3, 0.3)       
    const animationMillis = 2000                            
  
    const raycaster = new window.THREE.Raycaster()
    const tapPosition = new window.THREE.Vector2()
    let loader = null;

    window.THREE.ColorManagement.enabled = false;

    let surface ;
    let modelPlaced = false; 
    let modelPlaced2 = false;
    let setOpacity = false;
    let setOpacity2 = false;
    let setCream = false;
    let setVisibie = false;
    let modelMixer; 
    let modelMixer2;
    let currentModel; 
    let currentModel2;
    let animations; 
    let animations2;
    let currentAction;
    let currentAction2;
    let modelPlaced3 = true;
    let modelMixer3;
    let currentModel3;
    let animations3;
    let currentAction3;
    let touchMixer;
    
    let modelX;
    let modelZ;

    let preloadedModel = null;
    let preloadedModel2 = null;
    let preloadedModel3 = null;

    let modelCanvas = null;

    let timeoutIds = [];

    const removeCurrentModel = () => {
      if (currentModel !== null) {
          window.XR8.Threejs.xrScene().scene.remove(currentModel);
          window.XR8.Threejs.xrScene().scene.remove(currentModel2);
          window.XR8.Threejs.xrScene().scene.remove(currentModel3);
          currentModel = null;
          currentModel2 = null;
          currentModel3 = null;
          modelPlaced = false;

          const first = sessionStorage.getItem('first');
          if(first === 'true'){
          modelPlaced2 = true;
          modelPlaced3 = false;
        } else {
          modelPlaced2 = false;
          modelPlaced3 = true;
        }
          setOpacity = false;
          setOpacity2 = false;
          setCream = false;
          setVisibie = false;
          window.XR8.XrController.recenter()
          timeoutIds.forEach(clearTimeout);
          timeoutIds = [];
          EventBus.emit('soundThree', 'stop')
          EventBus.emit('soundFour', 'stop')
      }
    }

    console.log(modelMixer2,currentModel2,animations2,currentAction2,currentModel3,animations3)
   
    const initXrScene = ({scene, camera, renderer}) => {
      loader = new window.GLTFLoader(MANAGER).setCrossOrigin('anonymous').setDRACOLoader(DRACO_LOADER).setKTX2Loader(KTX2_LOADER.detectSupport(renderer)).setMeshoptDecoder(MeshoptDecoder);

      loader.load(modelFile2, (gltf) => {
        preloadedModel = gltf;
        preloadedModel.scene.traverse((o) => {
          if (o.isMesh) {
            if (!o.name.includes("bouquet")) {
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
            transparent: true,
            opacity: 1,
            });
            }
            
            if (o.name.includes("bouquet")) {
              o.visible = false;
            }
          }
        });
      });

      loader.load(modelFile, (gltf) => {
        preloadedModel2 = gltf;
        preloadedModel2.scene.traverse((o) => {
          if (o.isMesh) {
            if(o.name.includes("Plane")){
              o.material.opacity = 0;
              o.material.transparent = true;   
              o.material.needsUpdate = true;
            }
          }
        });
      });

      loader.load(modelFile3, (gltf) => {
        preloadedModel3 = gltf;
        preloadedModel3.scene.traverse((o) => {
          if (o.isMesh) {
            if(o.material.name === "pasted__latte1"){
              const texture = new window.THREE.TextureLoader().load('https://dt-static.syrup.co.kr/starbucks/0311/creamlatte1_BaseColor2.png');
              texture.colorSpace = window.THREE.SRGBColorSpace;
              const texture2 = new window.THREE.TextureLoader().load('https://dt-static.syrup.co.kr/starbucks/0311/creamlatte1_Normal.png');
              const oldMaterial = o.material;
              o.material = new window.THREE.MeshStandardMaterial({
                color: texture,
                map: oldMaterial.map,
                alphaMap: oldMaterial.alphaMap,
                normalMap: texture2,
                roughnessMap: oldMaterial.roughnessMap,
                metalnessMap: oldMaterial.metalnessMap,
              });
            }
          }
        });
      });

      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = window.THREE.PCFSoftShadowMap
      renderer.outputColorSpace = window.THREE.SRGBColorSpace
      renderer.punctualLights = true
      renderer.toneMapping = window.THREE.LinearToneMapping
      renderer.toneMappingExposure = 1.6;
  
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
  
      camera.near = 0.01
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
   
      window.XR8.Threejs.xrScene().scene.add(model.scene)
  
    
      new window.TWEEN.Tween(scale)
        .to(endScale, animationMillis)
        .easing(window.TWEEN.Easing.Elastic.Out) 
        .onUpdate(() => {
          model.scene.scale.set(scale.x, scale.y, scale.z)
        })
        .start()  
    }


    const placeObject = (pointX, pointZ) => {
      if (modelPlaced) return;
      modelPlaced = true;
      _textPanelToggle2(true);

      if(pointZ < -10){
        pointZ = -10;
      }

      modelX = pointX;
      modelZ = pointZ;

      preloadedModel2.scene.traverse((o) => {
        if (o.isMesh) {
          if(o.name.includes("Plane")){
            o.material.opacity = 0;
            o.material.transparent = true; 
            o.material.needsUpdate = true;  
          }
        }
      });
    
      setTimeout(() => {
        animateIn(preloadedModel2, pointX, pointZ, 90, endScale1)
          currentModel = preloadedModel2.scene;
          modelMixer = new window.THREE.AnimationMixer(preloadedModel2.scene);
          touchMixer = new window.THREE.AnimationMixer(preloadedModel2.scene);
          animations = preloadedModel2.animations;
          modelCanvas.addEventListener('touchstart', modelTouchHandler, true);
      }, 10)
    }

    const placeObject2 = (modelX, modelZ) => {
      if (modelPlaced2) return;
      modelPlaced2 = true;
      EventBus.emit('soundThree', 'play')
      sessionStorage.setItem('first', true);
      _textPanelToggle2(false);
      modelZ -= 1;
     try{
      preloadedModel.scene.traverse((o) => {
        if (o.isMesh) {
          o.material.opacity = 1;

          if (o.name.includes("bouquet")) {
            o.visible = false;
          }
        }
      });
       animateIn(preloadedModel, modelX, modelZ, 0,endScale2)

        clock2.start();
        currentModel2 = preloadedModel.scene;
        modelMixer2 = new window.THREE.AnimationMixer(preloadedModel.scene);
        animations2 = preloadedModel.animations;

        currentAction2 = modelMixer2.clipAction(animations2[0]);
        currentAction2.setLoop(window.THREE.LoopOnce); 
        currentAction2.clampWhenFinished = true;
        currentAction2.play();

        modelMixer2.addEventListener('finished', () => {
          timeoutIds.push(setTimeout(() => {
            clock4.start();
            setOpacity = true;
            modelPlaced3 = false;
            setVisibie = false;
            timeoutIds.forEach(clearTimeout);
          timeoutIds = [];
          }, 5000));
        });

        timeoutIds.push(setTimeout(() => {
          touchClock.start();
          animations.forEach((animation) => {
            let action = touchMixer.clipAction(animation);
            action.setLoop(window.THREE.LoopOnce); 
            action.clampWhenFinished = true;
            action.reset();
            action.play();
          });
          clock7.start();
          setVisibie = true;
        }, 12000))

        timeoutIds.push(setTimeout(() => {
          preloadedModel.scene.traverse((o) => {
            if (o.isMesh) {
              if (o.name.includes("bouquet")) {
                o.visible = true;
              }
            }
          })
        }, 17000))
  
     }
        catch(e){
        alert(e)
        }
    }

    const placeObject3 = (modelX, modelZ) => {
      if (modelPlaced3) return;
      modelPlaced3 = true;
      EventBus.emit('soundFour', 'play')
      sessionStorage.setItem('first', false);
      _textPanelToggle2(false);
      modelZ -= 2;
     try{
      preloadedModel3.scene.traverse((o) => {
        if (o.isMesh) {
          o.material.opacity = 1;
          o.material.transparent = true;
        }
      });

       animateIn(preloadedModel3, modelX, modelZ, 0,endScale3)

        clock3.start();
        currentModel3 = preloadedModel3.scene;
        modelMixer3 = new window.THREE.AnimationMixer(preloadedModel3.scene);
        animations3 = preloadedModel3.animations;

        currentAction3 = modelMixer3.clipAction(animations3[0]);
        currentAction3.setLoop(window.THREE.LoopOnce); 
        currentAction3.clampWhenFinished = true;
        currentAction3.play();

        modelMixer3.addEventListener('finished', () => {
          timeoutIds.push(setTimeout(() => {
            clock5.start();
            setOpacity2 = true;
            modelPlaced2 = false;
            timeoutIds.forEach(clearTimeout);
          timeoutIds = [];
          }, 5000));
        });

        timeoutIds.push(setTimeout(() => {
          clock6.start();
          setCream = true;
        }, 12000))
     }
        catch(e){
        alert(e)
        }
    }

    const modelTouchHandler = (e) => {
        if (!currentModel || !modelMixer || animations.length < 1) return; 
  
        tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;

        const {camera} = window.XR8.Threejs.xrScene();
        raycaster.setFromCamera(tapPosition, camera);

        const intersects = raycaster.intersectObject(currentModel, true);
        if (intersects.length > 0) {
      
          if(!modelPlaced2){
            placeObject2(modelX, modelZ);
            } else {
              placeObject3(modelX, modelZ);
            }
          
            const nextAction = modelMixer.clipAction(animations[2]);

            if (currentAction) {
                currentAction.stop();
            }

            nextAction.setLoop(window.THREE.LoopOnce); // 애니메이션을 한 번만 재생합니다.
            nextAction.clampWhenFinished = true; // 애니메이션 종료 시 마지막 프레임을 유지합니다.
            nextAction.reset();
            nextAction.play();
            currentAction = nextAction;


            nextAction.addEventListener('finished', () => {
             
                currentAction = null;
            });
          
        }
    };
  
    const placeObjectTouchHandler = async (e) => {
      if (e.touches.length === 2) {
        // window.XR8.XrController.recenter()
      }
  
      if (e.touches.length > 2) {
        return
      }

      if(!modelPlaced){
      await window.XR8.XrController.recenter()
    }
  
      setTimeout(() => {
      const {scene, camera} = window.XR8.Threejs.xrScene()
      console.log(scene)
  
      tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
      tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
  
      raycaster.setFromCamera(tapPosition, camera)
  
      const intersects = raycaster.intersectObject(surface)
   
      if (intersects.length === 1 && intersects[0].object === surface) {
          placeObject(intersects[0].point.x, intersects[0].point.z)
          _textPanelToggle(false);
      }
    },300)
    }
  
    return {
      name: 'placeground',
  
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
          if (modelMixer2) modelMixer2.update(clock2.getDelta());
          if (modelMixer3) modelMixer3.update(clock3.getDelta());
          if(touchMixer) touchMixer.update(touchClock.getDelta());
          if(setOpacity) {
            const delta = clock4.getDelta();
            preloadedModel.scene.traverse((o) => {
              if (o.isMesh) {
                o.material.opacity -= delta * 0.5;
                if (o.material.opacity < 0) {
                  o.material.opacity = 0;
                  setOpacity = false;
                  window.XR8.Threejs.xrScene().scene.remove(preloadedModel.scene);
                  _textPanelToggle2(false);
                  _textPanelToggle2(true);
                  clock4.stop();
                }
              }
            });

            preloadedModel2.scene.traverse((o) => {
              if (o.isMesh) {
                if (o.name.includes("Plane")) {
                  o.material.opacity -= delta * 0.5;
                  if (o.material.opacity < 0) {
                    o.material.opacity = 0;
                  }
                }
              }
            })
          }
          if(setOpacity2) {
            const delta = clock5.getDelta();
            preloadedModel3.scene.traverse((o) => {
              if (o.isMesh) { 
                o.material.opacity -= delta * 0.5;
                if (o.material.opacity < 0) {
                  o.material.opacity = 0;
                  setOpacity2 = false;
                  window.XR8.Threejs.xrScene().scene.remove(preloadedModel3.scene);
                  _textPanelToggle2(false);
                  _textPanelToggle2(true);
                  clock5.stop();
                }
              }
            });
          }
          if(setCream){
            const delta = clock6.getDelta();
  
          preloadedModel3.scene.scale.x += delta * 0.3;
          preloadedModel3.scene.scale.y += delta * 0.3;
          preloadedModel3.scene.scale.z += delta * 0.3;
          // preloadedModel3.scene.position.x += delta * 5;
          preloadedModel3.scene.position.z -= delta * 5;

          if(preloadedModel3.scene.scale.x > 0.9){
            preloadedModel3.scene.scale.x = 0.9;
            preloadedModel3.scene.scale.y = 0.9;
            preloadedModel3.scene.scale.z = 0.9;
            setCream = false;
            clock6.stop();
          }
         }
         if(setVisibie){
          const delta2 = clock7.getDelta();
          preloadedModel2.scene.traverse((o) => {
            if (o.isMesh) {
              if (o.name.includes("Plane")) {
                o.material.opacity += delta2 * 0.2;
                if (o.material.opacity > 1) {
                  o.material.opacity = 1;
                }
              }
            }
          })
         }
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