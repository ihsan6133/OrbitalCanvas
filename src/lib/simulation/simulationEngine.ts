import { BODY_DEFINITIONS } from "$lib/config/bodies/bodies";
import { createSun } from "$lib/render/objects/sun";
import { Renderer } from "$lib/render/renderer";
import * as THREE from 'three';
import { startEphemerisLoop } from "./ephemerisLoop";
import { createSkySphere } from "$lib/render/objects/skySphere";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { simulationState } from "./state.svelte";
import { labelManager, syncLabels } from "$lib/render/labels/labelStore.svelte";
import { distance, getScreenPosition, getWorldPosition, lerpCoordinates, snapCoordinates } from "$lib/render/objects/utils";
import { createBodies } from "./bodies/createBodies";
import { AU_TO_WORLD } from "$lib/config/units";
import { BodyRenderer } from "$lib/render/objects/BodyRenderer";
import { profiler } from "$lib/performance/Profiler";

export class SimulationEngine {
    renderer: Renderer;
    container: HTMLDivElement
    sun!: THREE.Mesh;
    bodyRenderers: Record<string, BodyRenderer> = {};
    skySphere!: THREE.Mesh;
    orbitControls!: OrbitControls;
    animationId: number|null = null;

    lastTime: number = 0;

    targetOriginAU=  {x:0,y:0,z:0};

    constructor(container: HTMLDivElement) {
        this.container = container;
        
        this.renderer = new Renderer(container, simulationState.canvasWidth, simulationState.canvasHeight);
    }

    initialize() {
        simulationState.bodies = createBodies(BODY_DEFINITIONS);

        this.addBodies();
        this.addSun();
        this.addSkySphere();
        this.initializeOrbitControls();
    }


    addSun() {
        this.sun = createSun(this.renderer.scene);
        labelManager.register('sun', "SUN", 100);
    }

    addBodies() {
        for (const body of simulationState.bodies) {
            const bodyDef = BODY_DEFINITIONS.find((b)=>{return b.id == body.id})!;
            const bodyRenderer = new BodyRenderer(this.renderer.scene, body, bodyDef.render, AU_TO_WORLD);

            if (bodyDef.ephemeris?.orbitalPeriod) {
                let parentBody;
                if (bodyDef.parentId) {
                    parentBody = simulationState.bodies.find((b)=>{return b.id == bodyDef.parentId});
                }
                bodyRenderer.generateOrbit(simulationState.currentTime, bodyDef.render, AU_TO_WORLD, bodyDef.ephemeris.orbitalPeriod, parentBody);
            }
            this.bodyRenderers[body.id] = bodyRenderer;
        }
    }

    addSkySphere() {
        this.skySphere = createSkySphere(this.renderer.scene);
    }

    initializeOrbitControls() {
		this.orbitControls = new OrbitControls(this.renderer.camera, this.renderer.renderer.domElement);
		// this.orbitControls.enableDamping = true;
		this.orbitControls.dampingFactor = 0.05;
		this.orbitControls.target.set(0, 0, 0); // Center on sun
		this.orbitControls.minDistance = 1; // Minimum zoom distance
		this.orbitControls.maxDistance = 50000; // Maximum zoom distance
        this.orbitControls.enablePan = false;
        

        this.renderer.camera.position.set(0, 100, 200);
        this.orbitControls.update();
    }

    update(deltaTime: number) {
        simulationState.currentTime += (deltaTime * simulationState.speedMultiplier) * 1000;
        
        const scaleFactor = 0.01; // adjust for appearance
        // Each frame
        

        this.renderer.render();
        this.orbitControls.update(deltaTime);
    
        // if (distance(simulationState.originAU, this.targetOriginAU) != 0) {
        //     lerpCoordinates(simulationState.originAU, this.targetOriginAU, 10 * deltaTime)
        //     snapCoordinates(simulationState.originAU, this.targetOriginAU, 1e-9);
            
        // } 
        
        let focusedBody = simulationState.bodies.find(b=> b.id == simulationState.focusedBody);
        simulationState.originAU = focusedBody!.positionAU;
        this.targetOriginAU = focusedBody!.positionAU;
    
            

        for (const body of simulationState.bodies) {
            const bodyRenderer = this.bodyRenderers[body.id];
            if (!bodyRenderer) continue;
            
            let parentBody = simulationState.bodies.find(b=> b.id == body.parentId);
            bodyRenderer.update(body, simulationState.originAU, AU_TO_WORLD, parentBody);
        }

        const sunPosition = getWorldPosition({x:0, y:0, z:0}, simulationState.originAU, AU_TO_WORLD);
        this.sun.position.set(sunPosition.x, sunPosition.y, sunPosition.z)
        const sunDistance = this.renderer.camera.position.distanceTo(this.sun.position);
        this.sun.scale.setScalar(Math.max(scaleFactor * sunDistance, 1.0));
        
        labelManager.updateTarget("sun", this.sun, this.renderer.camera);


        labelManager.resolveOverlaps();
        syncLabels()

    }

    run() {
        startEphemerisLoop()

        this.lastTime = 0;
        const animate = (now: number) => {
            this.animationId = requestAnimationFrame(animate);

            const deltaTime = (now - this.lastTime) / 1000;
            this.lastTime = now;

            profiler.measure('SimulationEngine Update', ()=>{this.update(deltaTime)});
        }
        this.animationId = requestAnimationFrame(animate);
    }

    
    updateFocus(bodyId: string) {
        simulationState.focusedBody = bodyId;
        this.targetOriginAU = bodyId == 'sun' ? {x:0,y:0,z:0} : simulationState.bodies.find((b)=>{ return b.id == bodyId})!.positionAU;
    }


    resize() {
        this.renderer.resize(simulationState.canvasWidth, simulationState.canvasHeight);
    }

    dispose() {
        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.renderer.dispose();
        this.orbitControls.dispose();
    }

    setCRT(enabled: boolean) {
        this.renderer.setCRTPass(enabled);
    }

    handleDoubleClick(mouseEvent: MouseEvent) {
        console.log('double clikced');
        let mouseX = mouseEvent.clientX;
        let mouseY = mouseEvent.clientY;

        const sortedBodies = [...simulationState.bodies];
        sortedBodies.sort((a, b) => b.priority - a.priority)

        for (const body of sortedBodies) {
            
            const worldPos = getWorldPosition(body.positionAU, simulationState.originAU, AU_TO_WORLD);
            const pos = getScreenPosition(new THREE.Vector3(worldPos.x, worldPos.y, worldPos.z), this.renderer.camera);
            if (!pos) continue;
            
            const dst = Math.sqrt((mouseX - pos.x)**2 + (mouseY - pos.y)**2)
            if (dst < 15) {                
                this.updateFocus(body.id); 
                break;               
            }
        }
    }
}