import * as THREE from 'three';
import Experience from './Experience.js';

export default class Renderer {
  constructor() {
    const experience = new Experience();
    Object.assign(this, experience);

    this.instance = null;
    this.video = null;
    this.currentFacingMode = 'environment';

    this.initialize();
  }

  async initialize() {
    this.setInstance();
    await this.setWebcamBackground();
    this.bindMethods();
  }

  bindMethods() {
    window.switchCamera = this.switchCamera.bind(this);
  }

  async getCameraStream(facingMode = this.currentFacingMode) {
    this.stopCurrentVideo();
    const { width, height } = this.sizes;

    return navigator.mediaDevices.getUserMedia({
      video: {
        facingMode,
        width: { ideal: height * 2 },
        height: { ideal: width * 2 },
      },
    });
  }

  stopCurrentVideo() {
    this.video?.srcObject?.getTracks().forEach(track => track.stop());
  }

  handleVideoMetadata(resolve) {
    this.video.play();
    this.updateBackgroundTexture();
    resolve();
  }

  async setWebcamBackground() {
    this.scene.background = null;
    this.video = document.createElement('video');
    Object.assign(this.video, {
      playsInline: true,
      autoplay: true,
      muted: false,
    });

    const stream = await this.getCameraStream();
    this.video.srcObject = stream;

    return new Promise(resolve => {
      this.video.onloadedmetadata = () => this.handleVideoMetadata(resolve);
    });
  }


  updateBackgroundTexture() {
    const videoTexture = new THREE.VideoTexture(this.video);
    Object.assign(videoTexture, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      colorSpace: THREE.SRGBColorSpace,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.RepeatWrapping,
    });

    if (this.currentFacingMode === 'user') {
      videoTexture.matrixAutoUpdate = false;
      videoTexture.matrix.scale(-1, 1);
    }

    this.scene.background = videoTexture;
  }

  setInstance() {
    this.instance = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: true,  
    });

    const { width, height, pixelRatio } = this.sizes;
    this.instance.setSize(width, height);
    this.instance.setPixelRatio(pixelRatio);

    Object.assign(this.instance, {
      toneMapping: THREE.LinearToneMapping,
      colorSpace: THREE.SRGBColorSpace,
      toneMappingExposure: Math.pow(2, 0),
    });
  }

  async switchCamera() {
    this.currentFacingMode = this.currentFacingMode === 'user' ? 'environment' : 'user';
    const stream = await this.getCameraStream();
    this.video.srcObject = stream;

    return new Promise(resolve => {
      this.video.onloadedmetadata = () => this.handleVideoMetadata(resolve);
    });
  }

  async resize() {
    const { width, height, pixelRatio } = this.sizes;
    this.instance.setSize(width, height);
    this.instance.setPixelRatio(pixelRatio);
    await this.setWebcamBackground();
  }

  dispose() {
    this.stopCurrentVideo();
    this.scene.background?.dispose?.();
    this.instance.dispose();
  }

  update() {
    this.instance.render(this.scene, this.camera.instance);
  }
}
