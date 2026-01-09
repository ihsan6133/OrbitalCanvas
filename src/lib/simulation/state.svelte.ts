import { string } from "three/tsl";
import type { PlanetPosition } from "./planetPosition";
import { AU_TO_WORLD } from "$lib/config/units";
import type { BodyState } from "./bodies/bodyState";


type SimulationState = {
    currentTime: number;
    speedMultiplier: number;
    isRunning: boolean;

    canvasWidth: number;
    canvasHeight: number;
    
    currentBodies: string[];
    focusedBody: string;

    bodies: BodyState[];

    originAU: {x: number, y: number, z: number};
    worldScale: number; // AU TO WORLD SCALE
}

export const simulationState: SimulationState = $state({
    currentTime: Date.now(),
    speedMultiplier: 1000000,
    isRunning: true,

    canvasWidth:0,
    canvasHeight:0,

    currentBodies: ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'],
    focusedBody: 'sun',

    bodies: [],
    worldScale: AU_TO_WORLD,
    originAU: {x: 0, y: 0, z: 0},
});