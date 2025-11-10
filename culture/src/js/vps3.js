/* eslint-disable no-alert */
/* globals XR8 THREE */

export const vpsModule = () => {

  let mixer
  let model
  const clock = new THREE.Clock()
  const modelFile = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/tree_house_bear_v005-v1.glb'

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
      let loader = null;

      // Adds mesh occluder, shadow material, and prebaked animation
      const initXrScene = ({scene, camera, renderer}) => {

        loader = new window.GLTFLoader(MANAGER).setCrossOrigin('anonymous').setDRACOLoader(DRACO_LOADER).setKTX2Loader(KTX2_LOADER.detectSupport(renderer)).setMeshoptDecoder(MeshoptDecoder);
    
        const ambientLight = new THREE.AmbientLight(0xffffff, 2)
        scene.add(ambientLight)
    

    

        loader.load(
          modelFile,
          (gltf) => {
            model = gltf.scene
            model.position.set(0, 1, 0)
            model.scale.set(0.6, 0.6, 0.6)
            mixer = new THREE.AnimationMixer(model)
            const clip = gltf.animations[0]
            mixer.clipAction(clip.optimize()).play()
            scene.add(model)
          }
        )

        camera.position.set(0, 2, 2)
      }

      return {
        name: 'threejsinitscene',
  
        onStart: ({canvas}) => {
          const {scene, camera, renderer} = XR8.Threejs.xrScene()  // Get the 3js scene from XR8.Threejs
    
          initXrScene({scene, camera, renderer})  // Add objects set the starting camera position.
    
          canvas.addEventListener('touchmove', (event) => {
            event.preventDefault()
          })
    
          XR8.XrController.updateCameraProjectionMatrix(
            {origin: camera.position, facing: camera.quaternion}
          )
    
          canvas.addEventListener(
            'touchstart', (e) => {
              e.touches.length === 1 && XR8.XrController.recenter()
            }, true
          )
        },
        onUpdate: () => {
          const delta = clock.getDelta()
          if (mixer) mixer.update(delta)
        },
        onDetach: () => {
        },
      }
    }