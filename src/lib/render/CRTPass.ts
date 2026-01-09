import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';

import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

export class CRTPass {
    crtPass: ShaderPass;

    constructor(composer: EffectComposer, w: number, h: number) {
        this.crtPass = new ShaderPass({
            uniforms: {
                tDiffuse: { value: null },
                time: { value: 0 },
                resolution: { value: new THREE.Vector2(w * 0.7, h * 0.7) }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform sampler2D tDiffuse;
                uniform float time;
                uniform vec2 resolution;
                varying vec2 vUv;

                void main() {
                    vec4 color = texture2D(tDiffuse, vUv);

                    float scan = sin(vUv.y * resolution.y) * 0.04;
                    float flicker = sin(time * 60.0);

                    float noise = fract(sin(dot(vUv + time * 0.0002, vec2(0,24.233))) * 2434233.0);
                    color.rgb += noise * 0.04;


                    color.rgb -= scan;

                    

                    // force green phosphor
                    float g = dot(color.rgb, vec3(0.3, 0.59, 0.11));
                    gl_FragColor = vec4(0.0, g * 1.2, 0.0, 1.0);
                }
            `
        });

        this.crtPass.uniforms['time'] =  { value: 0};
        composer.addPass(this.crtPass);
    }

    update() {
        this.crtPass.uniforms['time'].value = performance.now();
    }

    setEnabled(enabled: boolean) {
        this.crtPass.enabled = enabled;
    }
}