import type { RenderConfig } from "$lib/config/bodies/body.schema";
import type { BodyState } from "$lib/simulation/bodies/bodyState";
import * as THREE from 'three';
import { getWorldPosition } from "./utils";
import { OrbitRenderer } from "./OrbitRenderer";

function createCircleTexture(diameter: number, color: string = '#fff') {
    const canvas = document.createElement('canvas');
    canvas.width = diameter;
    canvas.height = diameter;
    const ctx = canvas.getContext('2d')!;

    // Clear canvas
    ctx.clearRect(0, 0, diameter, diameter);

    // Draw circle
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(diameter / 2, diameter / 2, diameter / 2, 0, Math.PI * 2);
    ctx.fill();

    // Create Three.js texture
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
}

export class BodyRenderer {
    body: BodyState

    dot: THREE.Points
    orbitRenderer?: OrbitRenderer;

    constructor(scene: THREE.Scene, body: BodyState, renderConfig: RenderConfig, worldScale: number) {
        this.body = body;
        const dotGeometry = new THREE.BufferGeometry();
        dotGeometry.setAttribute(
            'position',
            new THREE.BufferAttribute(new Float32Array([0, 0, 0]), 3)
        );

        const dotMaterial = new THREE.PointsMaterial({
            map: createCircleTexture(64, '#' + renderConfig.color.toString(16).padStart(6, '0')),
            size: 10,
            sizeAttenuation: false,
            transparent: true,
            opacity: 0.8,
            alphaTest: 0.5
        });

        this.dot = new THREE.Points(dotGeometry, dotMaterial);
        scene.add(this.dot);
    }

    generateOrbit(centerEpoch: number, renderConfig: RenderConfig, worldScale: number, orbitalPeriodDays: number, parentBody?: BodyState) {
        if (this.orbitRenderer) {
            this.orbitRenderer.dispose();
        }

        this.orbitRenderer = new OrbitRenderer(this.dot.parent as THREE.Scene, this.body, renderConfig, centerEpoch, worldScale, orbitalPeriodDays, parentBody);
    }

    update(body: BodyState, originAu: {x:number, y:number, z:number},  worldScale: number, parentBody?: BodyState) {
        this.body = body;
        this.dot.position.copy(getWorldPosition(body.positionAU, originAu, worldScale));
        if (this.orbitRenderer) {
            this.orbitRenderer.updatePosition(originAu, worldScale, parentBody);
        }
    }
}