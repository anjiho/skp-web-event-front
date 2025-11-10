/* eslint-disable no-alert */
/* globals XR8 THREE */

export const vpsModule = () => {

  let model
  let mixer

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
  
  const clock = new THREE.Clock()
  let loader = null;


  const initXrScene = ({scene, camera, renderer}) => {
  
    loader = new window.GLTFLoader(MANAGER).setCrossOrigin('anonymous').setDRACOLoader(DRACO_LOADER).setKTX2Loader(KTX2_LOADER.detectSupport(renderer)).setMeshoptDecoder(MeshoptDecoder);

    const ambientLight = new THREE.AmbientLight(0xffffff, 2)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1,100)
    directionalLight.position.set(5, 10, 5)
    directionalLight.shadow.mapSize.width = 1024
    directionalLight.shadow.mapSize.height = 1024
    directionalLight.shadow.camera.near = 0.5
    directionalLight.shadow.camera.far = 500
    directionalLight.castShadow = true
    scene.add(directionalLight)

    loader.load(modelFile, (gltf) => {
      model = gltf.scene
      model.scale.set(0.3, 0.3, 0.3)
      model.position.set(0, 0, 0)

      mixer = new THREE.AnimationMixer(model)
      const animation = gltf.animations[0]
      const action = mixer.clipAction(animation)
      action.play()

      scene.add(model)
    })


    camera.position.set(0, 2, 2)
  }

  return {
    name: 'threejsinitscene',

    onStart: ({canvas}) => {
      const {scene, camera, renderer} = XR8.Threejs.xrScene()

      initXrScene({scene, camera, renderer}) 

      canvas.addEventListener('touchmove', (event) => {
        event.preventDefault()
      })

      XR8.XrController.updateCameraProjectionMatrix(
        {origin: camera.position, facing: camera.quaternion}
      )
    },
    onUpdate: () => {
      if (mixer) {
        const delta = clock.getDelta()
        mixer.update(delta)
      }
  
    },
    onDetach: () => {
    },
  }
}
