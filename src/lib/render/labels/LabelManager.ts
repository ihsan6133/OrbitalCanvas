import { simulationState } from "$lib/simulation/state.svelte";
import { rendererState } from "../rendererState.svelte";
import type { LabelState } from "./labelState";
import * as THREE from 'three';


function measureText(text: string, className: string) {
    
    const el = document.createElement('div');
    el.className = className;
  el.style.position = 'absolute';
  el.style.visibility = 'hidden';
  el.textContent = text;
  document.querySelector('.overlay-container')?.appendChild(el);

  const size = { width: el.clientWidth, height: el.clientHeight };
  document.querySelector('.overlay-container')?.removeChild(el);
  return size;
}


export class LabelManager {
    private labels = new Map<string, LabelState>();
    private temp = new THREE.Vector3();

    register(id: string, text: string, priority: number = 50) {

        const size = measureText(text, `label${rendererState.crtStyleEnabled? ' retro':'' }`);
        

        this.labels.set(id, {id, text, x:0, y:0, visible: false, size, priority})
    }

    unregister(id: string) {
        this.labels.delete(id);
    }

    getAll(): LabelState[] {
        return [...this.labels.values()]
    }

    updateTarget(id: string, object: THREE.Object3D, camera: THREE.Camera) {
        const label = this.labels.get(id);
        if (!label) return;

        this.temp.setFromMatrixPosition(object.matrixWorld);
        this.temp.project(camera);

        if (this.temp.z > 1) {
            label.visible = false;
            return;
        }

        label.x = (this.temp.x * 0.5 + 0.5) * simulationState.canvasWidth;
        label.y = (-this.temp.y * 0.5 + 0.5) * simulationState.canvasHeight;

        // equivalent to transform translate(-100%, 0) translate(2px, 2px)
        label.y -= label.size.height;
        label.x += 3;
        label.y -= 3;

        label.visible =
            label.x >= 0 &&
            label.x <= simulationState.canvasWidth &&
            label.y >= 0 &&
            label.y <= simulationState.canvasHeight;

    }

    recalculateSizes() {
        
        
        let className = `label${rendererState.crtStyleEnabled? ' retro':'' }`;        
        
        for (const id of this.labels.keys()) {
            
            let label = this.labels.get(id)!;
            label.size = measureText(label.text, className);    
        }
    }

    resolveOverlaps() {
        const sorted = [...this.labels.values()]
        .filter(l => l.visible)
        .sort((a, b) => b.priority - a.priority);

        for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
            if (this.overlaps(sorted[i], sorted[j])) {
            sorted[j].visible = false;
            }
        }
        }
    }

    private overlaps(a: LabelState, b: LabelState) {
        
        let overlaps = !(
            a.x + a.size.width < b.x ||
            a.x > b.x + b.size.width ||
            a.y + a.size.height < b.y ||
            a.y > b.y + b.size.height
        );
        return overlaps    
    }

}