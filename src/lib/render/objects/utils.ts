import { AU_TO_WORLD } from "$lib/config/units";
import { simulationState } from "$lib/simulation/state.svelte";
import * as THREE from 'three';

export function getWorldPosition(positionAU: {x: number, y: number, z: number}, origin: {x: number, y: number, z: number}, worldScale: number): {x: number, y: number, z: number} {
    return {
        x: (positionAU.x - origin.x) * worldScale,
        y: (positionAU.y - origin.y) * worldScale,
        z: (positionAU.z - origin.z) * worldScale
    }
}

export function lerpCoordinates(src: {x:number,y:number,z:number}, target: {x:number, y:number,z:number}, lerp: number) {
    src.x +=
        (target.x - src.x) * lerp;
    src.y +=
        (target.y - src.y) * lerp;
    src.z +=
        (target.z - src.z) * lerp;

}

export function distance(a: {x:number,y:number,z:number}, b: {x:number,y:number,z:number}): number {
    return Math.sqrt((b.x - a.x)**2 + (b.y - a.y)**2 + (b.z - a.z)**2 );
}

export function snapCoordinates(src: {x:number,y:number,z:number}, target: {x:number, y:number,z:number}, threshold: number) {
    const dst = distance(src, target);

    if (dst < threshold) {
        src.x = target.x;
        src.y = target.y;
        src.z = target.z;
        
    }
}

export function getScreenPosition(pos: THREE.Vector3, camera: THREE.Camera): {x: number, y: number}|null {
    const screenPos = pos.clone();
    screenPos.project(camera);

    if (screenPos.z > 1) {
        return null;
    }

    const x = (screenPos.x * 0.5 + 0.5) * simulationState.canvasWidth;
    const y = (-screenPos.y * 0.5 + 0.5) * simulationState.canvasHeight;


    return {
        x, y
    }
}