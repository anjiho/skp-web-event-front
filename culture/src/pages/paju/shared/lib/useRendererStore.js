import { defineStore } from 'pinia';
import { WebGLRenderer,SRGBColorSpace,ACESFilmicToneMapping } from 'three';

export const useRendererStore = defineStore('renderer', () => {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });

  const initRenderer = (sizeX, sizeY) => {
    renderer.setPixelRatio(window.devicePixelRatio*2);
    renderer.setSize(window.innerWidth / sizeX, window.innerHeight / sizeY);
    renderer.punctualLights = true;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMappingExposure = Math.pow(2, 0);
  };

  const getRenderer = () => renderer;

  return { 
    initRenderer,
    getRenderer,
  };
});