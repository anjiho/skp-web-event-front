import * as THREE from 'three'
import Experience from './Experience.js'

export default class Camera {
    constructor() {
        this.experience = new Experience()
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.canvas = this.experience.canvas

        this.setInstance()
        this.bindMethods()
        
        this.mediaRecorder = null;
        this.recordedChunks = [];
        this.mimeType = '';
        this.recordingTimeout = null;
        this.db = null;

        this.initializeDB().catch(error => {
            console.error('Failed to initialize IndexedDB:', error);
        });
    }

    setInstance() {
        this.instance = new THREE.PerspectiveCamera(50, this.sizes.width / this.sizes.height, 0.1, 1000)
        this.instance.position.set(0, 2.3, 8)
        this.scene.add(this.instance)
    }

    resize() {
        this.instance.aspect = this.sizes.width / this.sizes.height
        this.instance.updateProjectionMatrix()
    }

    update() {
        if (this.controls) {
            this.controls.update();
        }
    }

    bindMethods() {
        window.startRecording = this.startRecording.bind(this)
        window.stopRecording = this.stopRecording.bind(this)
        window.captureImage = this.captureImage.bind(this)
        window.playVideo = this.playVideo.bind(this)
    }

    captureScene() {
        const renderer = this.experience.renderer.instance;

        const width = 2160/1.5;
        const height = 3240/1.5;
        
        const rt = new THREE.WebGLRenderTarget(width, height,{
            format: THREE.RGBAFormat,
            colorSpace: THREE.SRGBColorSpace
        });
        renderer.setRenderTarget(rt);
        renderer.render(this.scene, this.instance);
    
        const gl = renderer.getContext();
        const pixels = new Uint8Array(4 * width * height);
        gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    
        const imageData = new ImageData(width, height);
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const index = y * (4 * width) + (x * 4);
                const flipIndex = (height - y - 1) * (4 * width) + (x * 4);
                imageData.data[flipIndex] = pixels[index];
                imageData.data[flipIndex + 1] = pixels[index + 1];
                imageData.data[flipIndex + 2] = pixels[index + 2];
                imageData.data[flipIndex + 3] = pixels[index + 3];
            }
        }
    
        renderer.setRenderTarget(null); // Reset render target
        return imageData;
    }

    async captureImage() {
        const data = this.captureScene();
        const canvas = document.createElement('canvas');
        canvas.width = data.width;
        canvas.height = data.height;
        const ctx = canvas.getContext('2d');
        ctx.putImageData(data, 0, 0);

        const frameImageElement = document.querySelector('.frame img');

    
        if (frameImageElement.complete) {
          
            ctx.drawImage(frameImageElement, 0, 0, canvas.width, canvas.height);
        } else {
            
            await new Promise((resolve) => {
                frameImageElement.onload = () => {
                    ctx.drawImage(frameImageElement, 0, 0, canvas.width, canvas.height);
                    resolve();
                };
            });
        }
        
        const image = canvas.toDataURL('image/png');
       
    this.experience.saveImage(image)

        return image;
    }
    initializeDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('VideoRecordingDB', 1);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('videos')) {
                    db.createObjectStore('videos', { keyPath: 'id', autoIncrement: true });
                }
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve();
            };

            request.onerror = (event) => {
                console.error('IndexedDB initialization failed:', event.target.error);
                reject(event.target.error);
            };
        });
    }

    addVideoToDB(blob) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['videos'], 'readwrite');
            const store = transaction.objectStore('videos');
            const videoRecord = {
                blob: blob,
                timestamp: new Date()
            };
            const request = store.add(videoRecord);

            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = (event) => {
                console.error('Error saving video to IndexedDB:', event.target.error);
                reject(event.target.error);
            };
        });
    }

    getVideoById(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['videos'], 'readonly');
            const store = transaction.objectStore('videos');
            const request = store.get(id);

            request.onsuccess = () => {
                if (request.result) {
                    resolve(request.result.blob);
                } else {
                    reject('No video found with the provided ID.');
                }
            };

            request.onerror = (event) => {
                console.error('Error retrieving video from IndexedDB:', event.target.error);
                reject(event.target.error);
            };
        });
    }

    async startRecording() {
        if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
            console.warn('Recording is already in progress.');
            return;
        }

        // Ensure the database is initialized
        if (!this.db) {
            try {
                await this.initializeDB();
            } catch (error) {
                console.error('Failed to initialize IndexedDB:', error);
                return;
            }
        }

        const stream = this.canvas.captureStream(60); // 60 FPS
        if (!stream) {
            console.error('Failed to capture stream from canvas.');
            return;
        }

        this.recordedChunks = [];

        // Determine the appropriate MIME type
        let mimeType = '';
        if (MediaRecorder.isTypeSupported('video/webm; codecs=vp9')) {
            mimeType = 'video/webm; codecs=vp9';
            this.mimeType = 'video/webm';
        } else if (MediaRecorder.isTypeSupported('video/webm; codecs=vp8')) {
            mimeType = 'video/webm; codecs=vp8';
            this.mimeType = 'video/webm';
        } else if (MediaRecorder.isTypeSupported('video/mp4')) {
            mimeType = 'video/mp4';
            this.mimeType = 'video/mp4';
        } else {
            console.error('No supported MIME type found for MediaRecorder.');
            return;
        }

        const options = { mimeType };

        try {
            this.mediaRecorder = new MediaRecorder(stream, options);
        } catch (e) {
            console.error('MediaRecorder initialization failed:', e);
            return;
        }

        this.mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                this.recordedChunks.push(event.data);
            }
        };

        this.mediaRecorder.onstop = async () => {
            const blob = new Blob(this.recordedChunks, { type: this.mimeType });
            try {
              await this.addVideoToDB(blob);
            } catch (error) {
                console.error('Failed to save video to IndexedDB:', error);
            }
            this.recordingTimeout = null; // Reset the timeout ID
        };

        this.mediaRecorder.start();

        this.recordingTimeout = setTimeout(() => {
            this.stopRecording();
        }, 15000);
    }

    stopRecording() {
        if (!this.mediaRecorder || this.mediaRecorder.state !== 'recording') {
            console.warn('No recording is in progress.');
            return;
        }

        this.mediaRecorder.stop();

        if (this.recordingTimeout) {
            clearTimeout(this.recordingTimeout);
            this.recordingTimeout = null;
        }
    }

    async playVideo(id) {
        try {
            const blob = await this.getVideoById(id);
            const url = URL.createObjectURL(blob);
            const videoElement = document.createElement('video');
            videoElement.src = url;
            videoElement.controls = true;
            document.body.appendChild(videoElement);
        } catch (error) {
            console.error('Error playing video:', error);
        }
    }
}
