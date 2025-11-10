/* eslint-disable no-alert */
/* globals XR8 THREE */

export const customThreejsPipelineModule = () => {
  let scene3
  let engaged = false
  let combinePass
  let bloomPass
  const cameraTextureCopyPosition = new THREE.Vector2(0, 0)
  let cameraTexture
  let sceneTarget
  let copyPass

  let mixer
  let model

  const params = {
    threshold: 0,
    strength: 1.5,
    radius: 0.5,
    exposure: 0.5
  }


  const combineShader = {
    uniforms: {
      cameraTexture: {value: undefined},
      tDiffuse: {value: null},
      useAdditiveBlend: {value: false},
    },
    fragmentShader: `
  uniform sampler2D cameraTexture;
  uniform sampler2D tDiffuse; // Scene contents 
  uniform sampler2D bloomTexture;
  uniform vec2 u_resolutionRatio;
  uniform bool useAdditiveBlend;
  
  varying vec2 vUv;
  
  vec4 normalBlend(vec4 x, vec4 y, float opacity) {
  return y * opacity + x * (1.0 - opacity);
  }
  
  void main(void) {
    vec4 cameraColor = texture2D( cameraTexture, vUv);
    vec4 sceneColor = texture2D( tDiffuse, vUv);
    vec4 bloomColor = texture2D( bloomTexture, vUv);
  
    gl_FragColor = normalBlend(cameraColor, sceneColor, sceneColor.a);
    gl_FragColor += bloomColor;
    // gl_FragColor += bloomColor;
    // gl_FragColor = vec4(length(cameraColor.rgb), length(bloomColor.rgb), length(sceneColor.rgb), 1.); // Shows camera in red and scene in blue
  }
    `,
    vertexShader: `
    varying vec2 vUv;
	void main() {
		vUv = uv;
		gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
	}
    `,
  }

  const xrScene = () => scene3

  const modelFile = 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/tree_house_bear_v005-v1.glb'

  const clock = new THREE.Clock()
  let loader = null

  const engage = ({canvas, canvasWidth, canvasHeight, GLctx}) => {
    if (engaged) {
      return
    }
    const scene = new window.THREE.Scene()
    const camera = new window.THREE.PerspectiveCamera(
      60.0, /* initial field of view; will get set based on device info later. */
      canvasWidth / canvasHeight,
      0.01,
      1000.0,
    )
    scene.add(camera)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      context: GLctx,
      alpha: true,
      antialias: true,
    })
    renderer.debug.checkShaderErrors = false  // speeds up loading new materials
    renderer.autoClear = false
    renderer.autoClearDepth = false
    renderer.setClearColor(0xffffff, 0)
    renderer.toneMapping = THREE.ReinhardToneMapping
    renderer.toneMappingExposure = 1.5
    renderer.setSize(canvasWidth, canvasHeight)

    sceneTarget = new THREE.WebGLRenderTarget(canvasWidth, canvasHeight, {
      generateMipmaps: false,
    })

    const bloomComposer = new window.EffectComposer(renderer)
    bloomComposer.renderToScreen = false

    // Copy scene into bloom
    copyPass = new window.TexturePass(sceneTarget.texture)
    bloomComposer.addPass(copyPass)

    // Bloom Pass
    bloomPass = new window.UnrealBloomPass(
      new THREE.Vector2(canvasWidth, canvasHeight),
      1.5,
      0.4,
      0.85
    )
    bloomPass.clearColor = new THREE.Color(0xffffff)
    bloomPass.threshold = params.threshold
    bloomPass.strength = params.strength
    bloomPass.radius = params.radius

    bloomComposer.addPass(bloomPass)

    const composer = new window.EffectComposer(renderer)
    composer.addPass(copyPass)

    // Combine scene and camerafeed pass
    combinePass = new window.ShaderPass(combineShader)
    combinePass.clear = false
    combinePass.renderToScreen = true
    composer.addPass(combinePass)
    scene.add(new THREE.AmbientLight(0x404040, 3))
    scene3 = {scene, camera, renderer, bloomComposer, composer}

    window.scene3 = scene3
    window.XR8.Threejs.xrScene = xrScene

    engaged = true

    initXrScene({scene, camera, renderer})
  }

  const initXrScene = ({scene, camera, renderer}) => {

    // 조명 설정
    const ambientLight = new THREE.AmbientLight(0xffffff, 2)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1, 100)
    directionalLight.position.set(5, 10, 5)
    directionalLight.castShadow = true
    scene.add(directionalLight)

    // 모델 로딩
    const MANAGER = new window.THREE.LoadingManager()
    const REVISION = window.THREE.REVISION
    const THREE_PATH = `https://unpkg.com/three@0.${REVISION}.x`

    const DRACO_LOADER = new window.DRACOLoader(MANAGER).setDecoderPath(
      `${THREE_PATH}/examples/jsm/libs/draco/gltf/`,
    )
    const KTX2_LOADER = new window.KTX2Loader(MANAGER).setTranscoderPath(
      `${THREE_PATH}/examples/jsm/libs/basis/`,
    )

    const MeshoptDecoder = window.MeshoptDecoder

    loader = new window.GLTFLoader(MANAGER)
      .setCrossOrigin('anonymous')
      .setDRACOLoader(DRACO_LOADER)
      .setKTX2Loader(KTX2_LOADER.detectSupport(renderer))
      .setMeshoptDecoder(MeshoptDecoder)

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
    name: 'customthreejs',
    onStart: (args) => {
      engage(args)
      const {canvas} = args
      const {camera} = scene3

      canvas.addEventListener('touchmove', (event) => {
        event.preventDefault()
      })

      XR8.XrController.updateCameraProjectionMatrix({
        origin: camera.position,
        facing: camera.quaternion,
      })
    },
    onAttach: (args) => engage(args),
    onDetach: () => {
      engaged = false
    },
    onUpdate: ({processCpuResult}) => {
      const realitySource =
        processCpuResult.reality ||
        processCpuResult.facecontroller ||
        processCpuResult.handcontroller ||
        processCpuResult.layerscontroller

      if (!realitySource) {
        return
      }

      const {rotation, position, intrinsics} = realitySource
      const {camera} = scene3

      for (let i = 0; i < 16; i++) {
        camera.projectionMatrix.elements[i] = intrinsics[i]
      }

      if (camera.projectionMatrixInverse) {
        if (camera.projectionMatrixInverse.invert) {
          camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
        } else {
          camera.projectionMatrixInverse.getInverse(camera.projectionMatrix)
        }
      }

      if (rotation) {
        camera.setRotationFromQuaternion(rotation)
      }
      if (position) {
        camera.position.set(position.x, position.y, position.z)
      }

      if (mixer) {
        const delta = clock.getDelta()
        mixer.update(delta)
      }
    },
    onCanvasSizeChange: ({canvasWidth, canvasHeight}) => {
      if (!engaged) {
        return
      }

      cameraTexture = new THREE.DataTexture(
        new Uint8Array(canvasWidth * canvasHeight * 3),
        canvasWidth,
        canvasHeight,
        THREE.RGBFormat
      )

      const {renderer} = scene3
      renderer.setSize(canvasWidth, canvasHeight)
      const pixelRatio = THREE.MathUtils.clamp(window.devicePixelRatio, 1, 2)
      renderer.pixelRatio = pixelRatio

      // Update render pass sizes
      scene3.bloomComposer.setSize(
        canvasWidth * pixelRatio,
        canvasHeight * pixelRatio
      )
      scene3.bloomComposer.passes.forEach((pass) => {
        if (pass.setSize) {
          pass.setSize(canvasWidth * pixelRatio, canvasHeight * pixelRatio)
        }
      })
      scene3.composer.setSize(
        canvasWidth * pixelRatio,
        canvasHeight * pixelRatio
      )
      scene3.composer.passes.forEach((pass) => {
        if (pass.setSize) {
          pass.setSize(canvasWidth * pixelRatio, canvasHeight * pixelRatio)
        }
      })
      if (bloomPass && combinePass && sceneTarget && copyPass) {
        combinePass.uniforms.cameraTexture = {value: cameraTexture}
        combinePass.uniforms.bloomTexture = {
          value: bloomPass.renderTargetsHorizontal[0],
        }
        sceneTarget.setSize(
          canvasWidth * pixelRatio,
          canvasHeight * pixelRatio
        )
        copyPass.uniforms.tDiffuse = {value: sceneTarget.texture}
      }
    },
    onRender: () => {
      if (cameraTexture) {
        scene3.renderer.copyFramebufferToTexture(
          cameraTextureCopyPosition,
          cameraTexture
        )
      }
      if (sceneTarget) {
        scene3.renderer.setRenderTarget(sceneTarget)
      }
      scene3.renderer.clear()
      scene3.renderer.clearDepth()
      scene3.renderer.render(scene3.scene, scene3.camera)
      scene3.renderer.setRenderTarget(null)

      scene3.bloomComposer.render()
      scene3.composer.render()
    },
    xrScene: () => {
      return scene3
    },
  }
}
