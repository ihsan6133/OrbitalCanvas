import { AU_TO_WORLD } from '$lib/config/units';
import * as THREE from 'three'

export function createSun(scene: THREE.Scene) {
    const geometry = new THREE.SphereGeometry(0.00465047 * AU_TO_WORLD, 32, 32);

    const material = new THREE.MeshStandardMaterial({
      color: 0xffff00,
      emissive: 0xffff00,
      emissiveIntensity: 1.05
    }); 
    
    const sun = new THREE.Mesh(geometry, material);
    sun.castShadow = true;
    sun.receiveShadow = false;
    scene.add(sun); 
    
    const light = new THREE.PointLight(0xffffff, 4, 3000);
    light.castShadow = true;
    scene.add(light);   
    
    return sun;
}