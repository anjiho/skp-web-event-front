import * as THREE from 'three'
import Experience from '../Experience.js'

export default class Sticker {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        this.isMoving = false

        this.initialPinchDistance = 0;
        this.initialScale = new THREE.Vector3();

        this.onTouchStart = this.onTouchStart.bind(this);
        this.onTouchMove = this.onTouchMove.bind(this);
        this.onTouchEnd = this.onTouchEnd.bind(this);

        // 이벤트 리스너 추가
        window.addEventListener('touchstart', this.onTouchStart.bind(this));
        window.addEventListener('touchmove', this.onTouchMove.bind(this));
        window.addEventListener('touchend', this.onTouchEnd.bind(this));

        this.touchStartPosition = new THREE.Vector2();

        // 회전 관련 변수
        this.rotationSpeed = 0;

        // 마이크 설정
        this.setupMicrophone();
    }

    async setupMicrophone() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 2048;
            const source = this.audioContext.createMediaStreamSource(stream);
            source.connect(this.analyser);
            this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        } catch (err) {
            console.error('마이크 접근 오류:', err);
        }
    }

    setGeometry() {
        this.geometry = new THREE.PlaneGeometry(this.texture.image.width, this.texture.image.height);
    }

    setTextures() {
        // localStorage에서 받아온 이미지를 texture로 변환
        this.loader = new THREE.TextureLoader();
        this.loader.load(localStorage.getItem('pinwheel'), (texture) => {
            this.texture = texture;
            this.texture.wrapS = THREE.RepeatWrapping;
            this.texture.wrapT = THREE.RepeatWrapping;
            this.texture.colorSpace = THREE.SRGBColorSpace;
            this.setGeometry()
            this.setMaterial()
            this.setMesh()
        }, undefined, (err) => {
            console.error('텍스처 로드 중 오류 발생:', err);
        });
    }

    setMaterial() {
        this.material = new THREE.MeshBasicMaterial({
            map: this.texture,
            toneMapped: false,
        })
        this.material.transparent = true
    }

    setMesh() {
        this.mesh = new THREE.Mesh(this.geometry, this.material)
        this.mesh.receiveShadow = true
        this.mesh.scale.set(0.005, 0.005, 0.005)
        this.mesh.position.set(0, 1.5, 0)
        this.scene.add(this.mesh)
        this.mesh.name = 'stickers'
        this.experience.clickedObject.push(this.mesh);
    }

    onTouchStart(event) {
        if (this.isMoving) {
            this.touchStartPosition.set(event.touches[0].clientX, event.touches[0].clientY);
        }
        if (event.touches.length === 2 && this.isMoving) {
            const dx = event.touches[0].clientX - event.touches[1].clientX;
            const dy = event.touches[0].clientY - event.touches[1].clientY;
            this.initialPinchDistance = Math.sqrt(dx * dx + dy * dy);
            this.initialScale.copy(this.mesh.scale);
        }
    }

    onTouchMove(event) {
        if (this.isMoving) {
            const deltaX = event.touches[0].clientX - this.touchStartPosition.x;
            const deltaY = event.touches[0].clientY - this.touchStartPosition.y;

            const factor = 0.01;
            this.mesh.position.x += deltaX * factor;
            this.mesh.position.y -= deltaY * factor;
            this.touchStartPosition.set(event.touches[0].clientX, event.touches[0].clientY);
        }
        if (event.touches.length === 2 && this.isMoving) {
            const dx = event.touches[0].clientX - event.touches[1].clientX;
            const dy = event.touches[0].clientY - event.touches[1].clientY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const scale = distance / this.initialPinchDistance;
            this.mesh.scale.copy(this.initialScale).multiplyScalar(scale);
        }
    }

    onTouchEnd() {
        this.isMoving = false;
    }
    dispose() {
        this.mesh.geometry.dispose();
        this.mesh.material.dispose();
        this.scene.remove(this.mesh);
    }

    update() {
        // 오디오 데이터를 분석하여 회전 속도 설정
        if (this.analyser) {
            this.analyser.getByteFrequencyData(this.dataArray);
            let sum = 0;
            for (let i = 0; i < this.dataArray.length; i++) {
                sum += this.dataArray[i];
            }
            const average = sum / this.dataArray.length;

            this.rotationSpeed = (average / 128) * 0.6; 

            // 회전 임계값 낮추기
            if (this.rotationSpeed > 0.001) { 
                this.mesh.rotation.z += this.rotationSpeed;
            }
        }
    }
}
