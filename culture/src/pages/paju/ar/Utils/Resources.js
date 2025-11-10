import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import EventEmitter from './EventEmitter.js'

export default class Resources extends EventEmitter
{
    constructor(sources)
    {
        super()

        this.sources = sources

        this.items = {}
        this.toLoad = this.sources.length
        this.loaded = 0

        this.setLoaders()
        this.startLoading()
    }

    setLoaders() {
        this.loadingManager = new THREE.LoadingManager();

        const THREE_PATH = `https://unpkg.com/three@0.${THREE.REVISION}.x`;

        this.loaders = {};

        // DRACO Loader
        this.loaders.dracoLoader = new DRACOLoader(this.loadingManager);
        this.loaders.dracoLoader.setDecoderPath(`${THREE_PATH}/examples/jsm/libs/draco/gltf/`);

        // KTX2 Loader
        this.loaders.ktx2Loader = new KTX2Loader(this.loadingManager);
        this.loaders.ktx2Loader.setTranscoderPath(`${THREE_PATH}/examples/jsm/libs/basis/`);

        // Renderer for support detection
        const rendererForSupport = new THREE.WebGLRenderer();

        // GLTF Loader with custom settings
        this.loaders.gltfLoader = new GLTFLoader(this.loadingManager)
            .setCrossOrigin('anonymous')
            .setDRACOLoader(this.loaders.dracoLoader)
            .setKTX2Loader(this.loaders.ktx2Loader.detectSupport(rendererForSupport))
            .setMeshoptDecoder(MeshoptDecoder);

        this.loaders.textureLoader = new THREE.TextureLoader();
        this.loaders.cubeTextureLoader = new THREE.CubeTextureLoader();
        this.loaders.audioLoader = new THREE.AudioLoader();
        this.loaders.exrLoader = new EXRLoader();
    }


    startLoading()
    {
        // Load each source
        for(const source of this.sources)
        {
            if(source.type === 'gltfModel')
            {
                this.loaders.gltfLoader.load(
                    source.path,
                    (file) =>
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if(source.type === 'texture')
            {
                this.loaders.textureLoader.load(
                    source.path,
                    (file) =>
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if(source.type === 'cubeTexture')
            {
                this.loaders.cubeTextureLoader.load(
                    source.path,
                    (file) =>
                    {
                        this.sourceLoaded(source, file)
                    }
                )
            } else if(source.type === 'audio')
            {
                this.loaders.audioLoader.load(
                    source.path,
                    (buffer) =>
                    {
                        this.sourceLoaded(source, buffer)
                    }
                )
            } else if(source.type === 'exr')
            {
                this.loaders.exrLoader.load(
                    source.path,
                    (texture) =>
                    {
                        this.sourceLoaded(source, texture)
                    }
                )
            }
        }
    }

    sourceLoaded(source, file)
    {
        this.items[source.name] = file

        this.loaded++

        if(this.loaded === this.toLoad)
        {
            this.trigger('ready')
        }
    }
}