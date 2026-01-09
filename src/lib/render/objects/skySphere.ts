import * as THREE from 'three';

export function createSkySphere(scene: THREE.Scene) {
    const loader = new THREE.TextureLoader();
    const texture = loader.load('/skybox.jpg');
    texture.flipY = false;

    const geometry = new THREE.SphereGeometry(50000, 64, 64);
    const material = new THREE.MeshBasicMaterial({
    map: texture,
    side: THREE.BackSide
    });
    const sky = new THREE.Mesh(geometry, material);
    scene.add(sky);

    // rotate to align RA=0h with +X and Dec=0 with X-Z plane
    const obliquity = 23.439281 * Math.PI / 180; // tilt of ecliptic
    sky.rotation.x = obliquity; // rotate from equatorial → ecliptic
    sky.rotation.y = Math.PI;    // if RA increases left in your image
    return sky;
}