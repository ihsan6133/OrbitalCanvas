import { profiler } from "$lib/performance/Profiler";
import { simulationState } from "./state.svelte";

const UPDATE_RATE = 15;

const INTERVAL_MS = 1000 / UPDATE_RATE;


export function startEphemerisLoop() {
    setInterval(()=>{
        profiler.measure('Ephemeris Loop', ()=>{
            for (const body of simulationState.bodies) {
                const provider = body.positionProvider;
                if (provider) {
                    const pos = provider.getPositionAU(simulationState.currentTime);
                    body.positionAU = pos;
                }
            }
        }, 100)
             
    }, INTERVAL_MS); 
}