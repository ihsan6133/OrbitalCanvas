import * as THREE from 'three'

import { Planet } from 'astronomia/planetposition'

const SAMPLES = 512
type Vec3 = {x: number, y: number, z: number};

const ORBITAL_PERIODS: Record<string, number> = {
    "mercury": 88,
    "venus": 225,
    "earth": 365,
    "mars": 687,
    "jupiter": 4333,
    "saturn": 10759,
    "uranus": 30687,
    "neptune": 60190
}

export function generateOrbitPositions(positionProvider: PositionProvider, centerEpoch: number, orbitalPeriodDays: number, parentProvider?: PositionProvider): Vec3[] {

    const points: Vec3[] = [];
    const orbitalPeriodMs = orbitalPeriodDays * 86400000;

    const stepMs = orbitalPeriodMs / SAMPLES;

    const epochStart = centerEpoch - (orbitalPeriodMs * 0.5);

    for (let i = 0; i < SAMPLES; i++) {
        const epoch = epochStart + i * stepMs;
        
        const pos = positionProvider.getPositionAU(epoch);
        
        if (parentProvider) {
            const parentPos = parentProvider.getPositionAU(epoch);
            pos.x -= parentPos.x;
            pos.y -= parentPos.y;
            pos.z -= parentPos.z;
        } 
        
        points.push(pos);
    }

    points.push(points[0]); // Close the loop

    return points;
}