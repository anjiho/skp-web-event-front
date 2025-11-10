/* eslint-disable no-alert */
/* globals XR8 THREE */

import { EventBus } from './EventBus'

export const vpsModule = (config) => {
  let _cameraToggle = config.cameraToggle;
  let _seed = config.seed;

  let sparkles;
  let sparklesMaterial;
  let sparklesGeometry;
  let sparklesUniforms;

  let meshAnimation;

  let mixer;
  let actions = []; // Store animation actions here
  let loader = null;
  const clock = new window.THREE.Clock();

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

  const group = new THREE.Group();
  const groupSparkles = new THREE.Group();
  group.visible = false;
  groupSparkles.visible = false;

  // const modelFile = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/pin.glb';
  const animationFile = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/pin/tree_house_ani_v15-v2.glb';

  // Adds mesh occluder and prebaked animation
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
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);

    // Add prebaked animation, but do not play it yet
    loader.load(animationFile, (gltf) => {    
      meshAnimation = gltf.scene;
      meshAnimation.traverse((obj) => {
        obj.frustumCulled = false;
        if(obj.isMesh) {
          if(obj.name === 'ground_01') {
            obj.visible = false
          }
        }
      });
      mixer = new THREE.AnimationMixer(meshAnimation);
      gltf.animations.forEach((clip) => {
   
        let action = mixer.clipAction(clip.optimize());
        action.setLoop(THREE.LoopOnce);
        action.clampWhenFinished = true;

        actions.push(action); 
      });
      meshAnimation.scale.set(0.6, 0.6, 0.6);

      group.add(meshAnimation);
    });

    createSparkles();

    scene.add(group);
    scene.add(groupSparkles);

    camera.position.set(0, 2, 2);
  };

  const createSparkles = () => {
    const count = 10; // Number of particles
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

      sizes[i] = 10 + Math.random() * 4;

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
    groupSparkles.add(sparkles);
  };

  const locationFound = ({ detail }) => {
    group.position.copy(detail.position);
    group.position.y += 0.4;
    group.quaternion.copy(detail.rotation);
    group.visible = true;

    // Start the animations here
    if (actions && actions.length > 0) {
      actions.forEach((action) => action.play());
    }
    _cameraToggle(true);
    setTimeout(() => {
      groupSparkles.position.copy(detail.position);
      groupSparkles.position.y += 1.4;
      groupSparkles.quaternion.copy(detail.rotation);
      groupSparkles.visible = true;
      }, 3000)

    setTimeout(() => {
      EventBus.emit('soundOne', 'play');
      }, 11000)
  };

  const locationLost = () => {
    _cameraToggle(false);
    group.visible = false;
    groupSparkles.visible = false;
    if (actions && actions.length > 0) {
      actions.forEach((action) => action.stop());
      actions.forEach((action) => action.reset());
    }
    EventBus.emit('soundOne', 'stop');
  };

  // Return a camera pipeline module that adds scene elements on start.
  return {
    name: 'threejsinitscene',

    onStart: ({ canvas }) => {
      const { scene, camera, renderer } = XR8.Threejs.xrScene(); // Get the 3js scene from XR8.Threejs

      initXrScene({ scene, camera, renderer }); // Add objects set the starting camera position.

      // prevent scroll/pinch gestures on canvas
      canvas.addEventListener('touchmove', (event) => {
        event.preventDefault();
      });

      // Sync the xr controller's 6DoF position and camera parameters with our scene.
      XR8.XrController.updateCameraProjectionMatrix({
        origin: camera.position,
        facing: camera.quaternion,
      });
    },
    onUpdate: () => {
      if (!mixer) {
        return;
      }
      // Animate the model
      const delta = clock.getDelta();
      mixer.update(delta);

      if (sparklesUniforms) {
        sparklesUniforms.time.value += 0.01;
      }
    },
    listeners: [
      { event: 'reality.projectwayspotfound', process: locationFound },
      { event: 'reality.projectwayspotlost', process: locationLost },
    ],
  };
};
