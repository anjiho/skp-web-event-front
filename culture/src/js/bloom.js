/* eslint-disable no-alert */
/* globals THREE */

const params = {
  exposure: 1,
  strength: 1.5,
  threshold: 0,
  radius: 0,
}

export const bloomModule = () => {
  const LuminosityHighPassShader = {
    shaderID: 'luminosityHighPass',
    uniforms: {
      'tDiffuse': {value: null},
      'luminosityThreshold': {value: 1.0},
      'smoothWidth': {value: 1.0},
      'defaultColor': {value: new THREE.Color(0x000000)},
      'defaultOpacity': {value: 0.0},
    },
    vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
          }`,
    fragmentShader: /* glsl */ `
          uniform sampler2D tDiffuse;
          uniform vec3 defaultColor;
          uniform float defaultOpacity;
          uniform float luminosityThreshold;
          uniform float smoothWidth;
          varying vec2 vUv;
          void main() {
              vec4 texel = texture2D( tDiffuse, vUv );
              vec3 luma = vec3( 0.299, 0.587, 0.114 );
              float v = dot( texel.xyz, luma );
              vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );
              float alpha = smoothstep( luminosityThreshold + smoothWidth, luminosityThreshold, v );
              gl_FragColor = mix( outputColor, texel, alpha );
          }`,
  }
  class TransparentBackgroundFixedUnrealBloomPass extends window.Pass {
    constructor(resolution, strength, radius, threshold) {
      super()
      this.strength = strength !== undefined ? strength : 1
      this.radius = radius
      this.threshold = threshold
      this.resolution =
              resolution !== undefined
                ? new THREE.Vector2(resolution.x, resolution.y)
                : new THREE.Vector2(256, 256)
      // create color only once here, reuse it later inside the render function
      this.clearColor = new THREE.Color(0, 0, 0)
      // render targets
      const pars = {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
      }
      this.renderTargetsHorizontal = []
      this.renderTargetsVertical = []
      this.nMips = 5
      let resx = Math.round(this.resolution.x / 2)
      let resy = Math.round(this.resolution.y / 2)
      this.renderTargetBright = new THREE.WebGLRenderTarget(resx, resy, pars)
      this.renderTargetBright.texture.name = 'UnrealBloomPass.bright'
      this.renderTargetBright.texture.generateMipmaps = false
      for (let i = 0; i < this.nMips; i++) {
        const renderTargetHorizonal = new THREE.WebGLRenderTarget(resx, resy, pars)
        renderTargetHorizonal.texture.name = `UnrealBloomPass.h${i}`
        renderTargetHorizonal.texture.generateMipmaps = false
        this.renderTargetsHorizontal.push(renderTargetHorizonal)
        const renderTargetVertical = new THREE.WebGLRenderTarget(resx, resy, pars)
        renderTargetVertical.texture.name = `UnrealBloomPass.v${i}`
        renderTargetVertical.texture.generateMipmaps = false
        this.renderTargetsVertical.push(renderTargetVertical)
        resx = Math.round(resx / 2)
        resy = Math.round(resy / 2)
      }
      // luminosity high pass material
      const highPassShader = LuminosityHighPassShader
      this.highPassUniforms = THREE.UniformsUtils.clone(highPassShader.uniforms)
      this.highPassUniforms.luminosityThreshold.value = threshold
      this.highPassUniforms.smoothWidth.value = 0.01
      this.materialHighPassFilter = new THREE.ShaderMaterial({
        uniforms: this.highPassUniforms,
        vertexShader: highPassShader.vertexShader,
        fragmentShader: highPassShader.fragmentShader,
        defines: {},
      })
      // Gaussian Blur Materials
      this.separableBlurMaterials = []
      const kernelSizeArray = [3, 5, 7, 9, 11]
      resx = Math.round(this.resolution.x / 2)
      resy = Math.round(this.resolution.y / 2)
      for (let i = 0; i < this.nMips; i++) {
        this.separableBlurMaterials.push(this.getSeperableBlurMaterial(kernelSizeArray[i]))
        this.separableBlurMaterials[i].uniforms.texSize.value = new THREE.Vector2(resx, resy)
        resx = Math.round(resx / 2)
        resy = Math.round(resy / 2)
      }
      // Composite material
      this.compositeMaterial = this.getCompositeMaterial(this.nMips)
      this.compositeMaterial.uniforms.blurTexture1.value =
              this.renderTargetsVertical[0].texture
      this.compositeMaterial.uniforms.blurTexture2.value =
              this.renderTargetsVertical[1].texture
      this.compositeMaterial.uniforms.blurTexture3.value =
              this.renderTargetsVertical[2].texture
      this.compositeMaterial.uniforms.blurTexture4.value =
              this.renderTargetsVertical[3].texture
      this.compositeMaterial.uniforms.blurTexture5.value =
              this.renderTargetsVertical[4].texture
      this.compositeMaterial.uniforms.bloomStrength.value = strength
      this.compositeMaterial.uniforms.bloomRadius.value = 0.1
      this.compositeMaterial.needsUpdate = true
      const bloomFactors = [1.0, 0.8, 0.6, 0.4, 0.2]
      this.compositeMaterial.uniforms.bloomFactors.value = bloomFactors
      this.bloomTintColors = [
        new THREE.Vector3(1, 1, 1),
        new THREE.Vector3(1, 1, 1),
        new THREE.Vector3(1, 1, 1),
        new THREE.Vector3(1, 1, 1),
        new THREE.Vector3(1, 1, 1),
      ]
      this.compositeMaterial.uniforms.bloomTintColors.value =
              this.bloomTintColors
      // copy material
      if (window.CopyShader === undefined) {
        console.error('THREE.UnrealBloomPass relies on CopyShader')
      }
      const copyShader = window.CopyShader
      this.copyUniforms = THREE.UniformsUtils.clone(copyShader.uniforms)
      this.copyUniforms.opacity.value = 1.0
      this.materialCopy = new THREE.ShaderMaterial({
        uniforms: this.copyUniforms,
        vertexShader: copyShader.vertexShader,
        fragmentShader: copyShader.fragmentShader,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
        transparent: true,
      })
      this.enabled = true
      this.needsSwap = false
      this._oldClearColor = new THREE.Color()
      this.oldClearAlpha = 1
      this.basic = new THREE.MeshBasicMaterial()
      this.fsQuad = new window.FullScreenQuad(null)
    }
  
    dispose() {
      for (let i = 0; i < this.renderTargetsHorizontal.length; i++) {
        this.renderTargetsHorizontal[i].dispose()
      }
      for (let i = 0; i < this.renderTargetsVertical.length; i++) {
        this.renderTargetsVertical[i].dispose()
      }
      this.renderTargetBright.dispose()
    }
  
    setSize(width, height) {
      let resx = Math.round(width / 2)
      let resy = Math.round(height / 2)
      this.renderTargetBright.setSize(resx, resy)
      for (let i = 0; i < this.nMips; i++) {
        this.renderTargetsHorizontal[i].setSize(resx, resy)
        this.renderTargetsVertical[i].setSize(resx, resy)
        this.separableBlurMaterials[i].uniforms.texSize.value = new THREE.Vector2(resx, resy)
        resx = Math.round(resx / 2)
        resy = Math.round(resy / 2)
      }
    }
  
    render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
      renderer.getClearColor(this._oldClearColor)
      this.oldClearAlpha = renderer.getClearAlpha()
      const oldAutoClear = renderer.autoClear
      renderer.autoClear = false
      renderer.setClearColor(this.clearColor, 0)
      if (maskActive) renderer.state.buffers.stencil.setTest(false)
      // Render input to screen
      if (this.renderToScreen) {
        this.fsQuad.material = this.basic
        this.basic.map = readBuffer.texture
        renderer.setRenderTarget(null)
        renderer.clear()
        this.fsQuad.render(renderer)
      }
      // 1. Extract Bright Areas
      this.highPassUniforms.tDiffuse.value = readBuffer.texture
      this.highPassUniforms.luminosityThreshold.value = this.threshold
      this.fsQuad.material = this.materialHighPassFilter
      renderer.setRenderTarget(this.renderTargetBright)
      renderer.clear()
      this.fsQuad.render(renderer)
      // 2. Blur All the mips progressively
      let inputRenderTarget = this.renderTargetBright
      for (let i = 0; i < this.nMips; i++) {
        this.fsQuad.material = this.separableBlurMaterials[i]
        this.separableBlurMaterials[i].uniforms.colorTexture.value =
                  inputRenderTarget.texture
        this.separableBlurMaterials[i].uniforms.direction.value =
                  TransparentBackgroundFixedUnrealBloomPass.BlurDirectionX
        renderer.setRenderTarget(this.renderTargetsHorizontal[i])
        renderer.clear()
        this.fsQuad.render(renderer)
        this.separableBlurMaterials[i].uniforms.colorTexture.value =
                  this.renderTargetsHorizontal[i].texture
        this.separableBlurMaterials[i].uniforms.direction.value =
                  TransparentBackgroundFixedUnrealBloomPass.BlurDirectionY
        renderer.setRenderTarget(this.renderTargetsVertical[i])
        renderer.clear()
        this.fsQuad.render(renderer)
        inputRenderTarget = this.renderTargetsVertical[i]
      }
      // Composite All the mips
      this.fsQuad.material = this.compositeMaterial
      this.compositeMaterial.uniforms.bloomStrength.value = this.strength
      this.compositeMaterial.uniforms.bloomRadius.value = this.radius
      this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors
      renderer.setRenderTarget(this.renderTargetsHorizontal[0])
      renderer.clear()
      this.fsQuad.render(renderer)
      // Blend it additively over the input texture
      this.fsQuad.material = this.materialCopy
      this.copyUniforms.tDiffuse.value =
              this.renderTargetsHorizontal[0].texture
      if (maskActive) renderer.state.buffers.stencil.setTest(true)
      if (this.renderToScreen) {
        renderer.setRenderTarget(null)
        this.fsQuad.render(renderer)
      } else {
        renderer.setRenderTarget(readBuffer)
        this.fsQuad.render(renderer)
      }
      // Restore renderer settings
      renderer.setClearColor(this._oldClearColor, this.oldClearAlpha)
      renderer.autoClear = oldAutoClear
    }
  
    getSeperableBlurMaterial(kernelRadius) {
      return new THREE.ShaderMaterial({
        defines: {
          KERNEL_RADIUS: kernelRadius,
          SIGMA: kernelRadius,
        },
        uniforms: {
          colorTexture: {value: null},
          texSize: {value: new THREE.Vector2(0.5, 0.5)},
          direction: {value: new THREE.Vector2(0.5, 0.5)},
        },
        vertexShader: `varying vec2 vUv;
                  void main() {
                      vUv = uv;
                      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
                  }`,
        fragmentShader: `#include <common>
                          varying vec2 vUv;
                  uniform sampler2D colorTexture;
                  uniform vec2 texSize;
                  uniform vec2 direction;
                  float gaussianPdf(in float x, in float sigma) {
                      return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
                  }
                  void main() {\n\
            vec2 invSize = 1.0 / texSize;\
            float fSigma = float(SIGMA);\
            float weightSum = gaussianPdf(0.0, fSigma);\
            float alphaSum = 0.0;\
            vec3 diffuseSum = texture2D( colorTexture, vUv).rgb * weightSum;\
            for( int i = 1; i < KERNEL_RADIUS; i ++ ) {\
              float x = float(i);\
              float w = gaussianPdf(x, fSigma);\
              vec2 uvOffset = direction * invSize * x;\
              vec4 sample1 = texture2D( colorTexture, vUv + uvOffset);\
              vec4 sample2 = texture2D( colorTexture, vUv - uvOffset);\
              diffuseSum += (sample1.rgb + sample2.rgb) * w;\
              alphaSum += (sample1.a + sample2.a) * w;\
              weightSum += 2.0 * w;\
            }\
            gl_FragColor = vec4(diffuseSum/weightSum, alphaSum/weightSum);\n\
          }`,
      })
    }
  
    getCompositeMaterial(nMips) {
      return new THREE.ShaderMaterial({
        defines: {
          NUM_MIPS: nMips,
        },
        uniforms: {
          blurTexture1: {value: null},
          blurTexture2: {value: null},
          blurTexture3: {value: null},
          blurTexture4: {value: null},
          blurTexture5: {value: null},
          dirtTexture: {value: null},
          bloomStrength: {value: 1.0},
          bloomFactors: {value: null},
          bloomTintColors: {value: null},
          bloomRadius: {value: 0.0},
        },
        vertexShader: `varying vec2 vUv;
                  void main() {
                      vUv = uv;
                      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
                  }`,
        fragmentShader: `varying vec2 vUv;
                  uniform sampler2D blurTexture1;
                  uniform sampler2D blurTexture2;
                  uniform sampler2D blurTexture3;
                  uniform sampler2D blurTexture4;
                  uniform sampler2D blurTexture5;
                  uniform sampler2D dirtTexture;
                  uniform float bloomStrength;
                  uniform float bloomRadius;
                  uniform float bloomFactors[NUM_MIPS];
                  uniform vec3 bloomTintColors[NUM_MIPS];
                  float lerpBloomFactor(const in float factor) {
                      float mirrorFactor = 1.2 - factor;
                      return mix(factor, mirrorFactor, bloomRadius);
          }
          #define HALF_PI 1.5707963267948966
          float elasticIn(float t) {
            //return sin(13.0 * t * HALF_PI) * pow(2.0, 10.0 * (t - 1.0));
            return sin(min(t*10., HALF_PI)) * cos(t * ((HALF_PI * 2.) / 2.2) / 3.) * 1.2;
          }
          vec3 hsl2rgb( in vec3 c )
          {
              vec3 rgb = clamp( abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0 );
              return c.z + c.y * (rgb-0.5)*(1.0-abs(2.0*c.z-1.0));
          }
  
                  void main() {
                      gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
                          lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
                          lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
                          lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
                          lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
                  }`,
      })
    }
  }
  
  TransparentBackgroundFixedUnrealBloomPass.BlurDirectionX = new THREE.Vector2(1.0, 0.0)
  TransparentBackgroundFixedUnrealBloomPass.BlurDirectionY = new THREE.Vector2(0.0, 1.0)

  const UnrealBloomPass = TransparentBackgroundFixedUnrealBloomPass
  let scene3
  let isSetup = false
  let combinePass
  let bloomPass
  const cameraTextureCopyPosition = new THREE.Vector2(0, 0)
  let cameraTexture
  let sceneTarget
  let copyPass


  let width
  let height
  console.log(width, height)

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
  console.log(combinePass,bloomPass,copyPass,combineShader)
  const xrScene = () => scene3

  const trySetup = ({canvas, canvasWidth, canvasHeight, GLctx}) => {
    if (isSetup) {
      return
    }
    isSetup = true

    width = canvasWidth
    height = canvasHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60.0 /* initial field of view; will get set based on device info later. */,
      canvasWidth / canvasHeight,
      0.01,
      1000
    )
    scene.add(camera)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      context: GLctx,
      alpha: true,
      antialias: true,
    })
    renderer.debug.checkShaderErrors = true  // speeds up loading new materials
    renderer.autoClear = false
    renderer.autoClearDepth = false
    renderer.setClearColor(0xffffff, 0)
    renderer.toneMapping = THREE.ReinhardToneMapping
    renderer.toneMappingExposure = params.exposure
    renderer.setSize(canvasWidth, canvasHeight)

    sceneTarget = new THREE.WebGLRenderTarget(canvasWidth, canvasHeight, {
      generateMipmaps: false,
    })

    // Bloom Composer
    const bloomComposer = new window.EffectComposer(renderer)
    bloomComposer.renderToScreen = false

    // Copy scene into bloom
    copyPass = new window.TexturePass(sceneTarget.texture)
    bloomComposer.addPass(copyPass)

    // Bloom Pass
    bloomPass = new UnrealBloomPass(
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

    combinePass = new window.ShaderPass(combineShader)
    combinePass.clear = false
    combinePass.renderToScreen = true
    composer.addPass(combinePass)

    scene.add(new THREE.AmbientLight(0x404040, 3))
    scene3 = {scene, camera, renderer,composer, bloomComposer}

    window.scene3 = scene3
    window.XR8.Threejs.xrScene = xrScene

  }

  return {
    name: 'customthreejs',
    onStart: args => trySetup(args),
    onDetach: () => {
      isSetup = false
    },
    onUpdate: ({processCpuResult}) => {
      const realitySource =
        processCpuResult.reality || processCpuResult.facecontroller
        

      if (!realitySource) {
        return
      }

      const {rotation, position, intrinsics} = realitySource
      const {camera} = scene3

      for (let i = 0; i < 16; i++) {
        camera.projectionMatrix.elements[i] = intrinsics[i]
      }

      if (camera.projectionMatrixInverse) {
        camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      }

      if (rotation) {
        camera.setRotationFromQuaternion(rotation)
      }
      if (position) {
        camera.position.set(position.x, position.y, position.z)
      }
    },
    onCanvasSizeChange: ({
      canvasWidth,
      canvasHeight,
    }) => {
      if (!isSetup) {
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
    // Get a handle to the xr scene, camera, renderer, and composers
    xrScene,
  }
    }