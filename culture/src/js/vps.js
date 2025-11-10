/* eslint-disable no-alert */
/* globals XR8 THREE */

import { EventBus } from './EventBus'

export const vpsModule = (config) => {

  let _cameraToggle = config.cameraToggle
  let _seed = config.seed
  
  let sparkles;
  let sparklesMaterial;
  let sparklesGeometry;
  let sparklesUniforms;

  let model
  let modelPlaced = false
  let mixer

  const raycaster = new THREE.Raycaster()
  const tapPosition = new THREE.Vector2()
  let surface  

  const modelFile = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/tree_house_ani_v15-v2.glb'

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
    let preloadedGltf = null;

      const initXrScene = ({scene, camera, renderer}) => {
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFSoftShadowMap

        renderer.outputColorSpace = window.THREE.SRGBColorSpace
        renderer.punctualLights = true
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1
        renderer.outputEncoding = THREE.sRGBEncoding

        loader = new window.GLTFLoader(MANAGER).setCrossOrigin('anonymous').setDRACOLoader(DRACO_LOADER).setKTX2Loader(KTX2_LOADER.detectSupport(renderer)).setMeshoptDecoder(MeshoptDecoder);
    
        const ambientLight = new THREE.AmbientLight(0xffffff, 2)
        scene.add(ambientLight)
    
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1,100)
        directionalLight.position.set(5, 10, 5)
        directionalLight.shadow.mapSize.width = 1024  // default
        directionalLight.shadow.mapSize.height = 1024  // default
        directionalLight.shadow.camera.near = 0.5  // default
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

      const createSparkles = (pointX, pointZ) => {
        if(modelPlaced) {
          return
        }

        const count = 10; // Number of particles
        const positions = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const colors = new Float32Array(count * 3);
        const speeds = new Float32Array(count);
        const noises = new Float32Array(count * 3);
        const opacities = new Float32Array(count);
    
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 4; // X
          positions[i * 3 + 1] = Math.random() * 2; // Y
          positions[i * 3 + 2] = (Math.random() - 0.5) * 4; // Z
    
          sizes[i] = 2 + Math.random() * 4;
    
          const brightColors = [
            { r: 1.0, g: 0.0, b: 0.0 }, // Bright Red
            { r: 0.0, g: 0.0, b: 1.0 }, // Bright Green
            { r: 1.0, g: 1.0, b: 0.0 }, // Bright Yellow
          ];
    
          // Set default color
          colors[i * 3] = brightColors[_seed].r; // R
          colors[i * 3 + 1] = brightColors[_seed].g; // G
          colors[i * 3 + 2] = brightColors[_seed].b; // B
    
          speeds[i] = 5;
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
        sparkles.position.set(pointX, 1, pointZ);
        setTimeout(() => {
        XR8.Threejs.xrScene().scene.add(sparkles);
        }, 3000)
      };
      
      const placeObject = (pointX, pointZ) => {
        _cameraToggle(true)
        if (modelPlaced) {
          return
        }
        modelPlaced = true
        const gltf = preloadedGltf
        model = window.SkeletonUtils.clone(gltf.scene)
        model.castShadow = true
        model.scale.set(0.3, 0.3, 0.3)
        model.position.set(pointX, 0, pointZ)
        mixer = new THREE.AnimationMixer(model)
        gltf.animations.forEach((clip) => {
        mixer.clipAction(clip.optimize()).setLoop(THREE.LoopOnce)
        mixer.clipAction(clip.optimize()).clampWhenFinished = true
        mixer.clipAction(clip.optimize()).play()
        })

        XR8.Threejs.xrScene().scene.add(model)

        setTimeout(() => {
          EventBus.emit('soundOne', 'play');
          }, 11000)
      }

      const placeObjectTouchHandler = (e) => {
        if (e.touches.length === 2) {
          XR8.XrController.recenter()
        }
    
        if (e.touches.length > 2) {
          return
        }
        XR8.XrController.recenter()
        const { camera} = XR8.Threejs.xrScene()
    
        tapPosition.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
        tapPosition.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
    
        raycaster.setFromCamera(tapPosition, camera)
    
        const intersects = raycaster.intersectObject(surface)
    
        if (intersects.length === 1 && intersects[0].object === surface) {
          createSparkles(intersects[0].point.x+0.2, intersects[0].point.z-2)
          placeObject(intersects[0].point.x, intersects[0].point.z-2)
        }
      }
    
      return {
        name: 'threejsinitscene',
  
        onStart: ({canvas}) => {
          const {scene, camera, renderer} = XR8.Threejs.xrScene()  
    
          initXrScene({scene, camera, renderer}) 

          loader.load(modelFile, (gltf) => {
            gltf.scene.traverse((child) => {
              child.frustumCulled = false
              if(child.isMesh) {
                if(child.name === 'ground_01') {
                  child.visible = false
                }
              }
            })
            preloadedGltf = gltf;
            console.log('Model preloaded successfully.');
          });
    
          canvas.addEventListener('touchstart', placeObjectTouchHandler, true)

          canvas.addEventListener('touchmove', (event) => {
            event.preventDefault()
          })
    
          XR8.XrController.updateCameraProjectionMatrix(
            {origin: camera.position, facing: camera.quaternion}
          )


        },
        onUpdate: () => {
          if (!mixer) {
            return
          }
          const delta = clock.getDelta()
          mixer.update(delta)

          if (sparklesUniforms) {
            sparklesUniforms.time.value += 0.01;
          }
        },
        onDetach: () => {
            modelPlaced = false
        },
      }
    }