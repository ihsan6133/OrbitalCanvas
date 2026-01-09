import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { CRTPass } from './CRTPass';


export class Renderer {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    composer: EffectComposer;
    fxaaPass: ShaderPass;

    crtPass: CRTPass;
    scale: number = 1.0;

    constructor(container: HTMLDivElement, width: number, height: number) {
        this.scene = new THREE.Scene();

        this.camera = new THREE.PerspectiveCamera(
            75,
            width / height,
            0.1,
            100000
        );

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setPixelRatio(window.devicePixelRatio)
        this.renderer.setSize(width * 0.4, height * 0.4, false);
        this.renderer.shadowMap.enabled = true;
        container.appendChild(this.renderer.domElement);
    

        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(new RenderPass(this.scene, this.camera));

        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(width, height),
            1.5, // strength
            0.2, // radius
            0.95 // threshold
        );
        this.composer.addPass(bloomPass);

        this.crtPass = new CRTPass(this.composer, width, height);

    
        this.fxaaPass = new ShaderPass(FXAAShader);
        this.fxaaPass.material.uniforms['resolution'].value.set(1 / width, 1 / height);
        this.composer.addPass(this.fxaaPass);
        this.composer.setPixelRatio(window.devicePixelRatio);
        
    }

    resize(width: number, height: number) {
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width , height , false);
        this.composer.setSize(width, height);
        if (this.fxaaPass)
            this.fxaaPass.material.uniforms['resolution'].value.set(1 / width, 1 / height);
    }
    
    render() {
        this.crtPass.update();
        this.composer.render();
    }

    dispose() {
        this.renderer.dispose();
        this.composer.dispose();

    }

    setCRTPass(enabled: boolean) {
        this.crtPass.setEnabled(enabled);
    }
}