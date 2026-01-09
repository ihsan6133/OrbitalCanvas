import type { RenderConfig } from '$lib/config/bodies/body.schema';
import { generateOrbitPositions } from '$lib/ephemeris/orbits';
import type { BodyState } from '$lib/simulation/bodies/bodyState';
import { LineMaterial } from 'three/examples/jsm/Addons.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import * as THREE from 'three';
import { getWorldPosition } from './utils';

export class OrbitRenderer {
    line: Line2;

    constructor(scene: THREE.Scene, body: BodyState, renderConfig: RenderConfig, centerEpoch: number, scale: number, orbitalPeriodDays: number, parentBody?: BodyState) {
        if (!body.positionProvider) {
            throw new Error("Body does not have a position provider for orbit generation");
        }
        const orbitPositions = generateOrbitPositions(body.positionProvider, centerEpoch, orbitalPeriodDays, parentBody?.positionProvider!);
        const points = orbitPositions.map(pos => new THREE.Vector3(pos.x * scale, pos.y * scale, pos.z * scale));

        const geometry = new LineGeometry().setFromPoints(points);
        this.line = new Line2(geometry, new LineMaterial({ color: renderConfig.color, transparent: true, opacity: 1, linewidth: 1.7 }));
        this.line.computeLineDistances();
        if (parentBody) {
            this.line.position.set(parentBody.positionAU.x * scale, parentBody.positionAU.y * scale, parentBody.positionAU.z * scale);
        }
        scene.add(this.line);   
    }

    updatePosition(originAU: {x: number, y: number, z: number}, worldScale: number, parentBody?: BodyState) {
        const position = getWorldPosition({x:0,y:0,z:0}, originAU, worldScale);
        this.line.position.set(0,0,0);
        if (parentBody) {
            this.line.position.x += parentBody.positionAU.x * worldScale;
            this.line.position.y += parentBody.positionAU.y * worldScale;
            this.line.position.z += parentBody.positionAU.z * worldScale;
        }
        this.line.position.x += position.x;
        this.line.position.y += position.y;
        this.line.position.z += position.z;
    }

    dispose() {
        this.line.geometry.dispose();
        (this.line.material as THREE.Material).dispose();
    }



}