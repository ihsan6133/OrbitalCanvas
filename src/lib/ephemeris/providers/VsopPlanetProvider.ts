import { Planet } from 'astronomia/planetposition';

import earthData from 'astronomia/data/vsop87Bearth';
import mercuryData from 'astronomia/data/vsop87Bmercury';
import venusData from 'astronomia/data/vsop87Bvenus';
import marsData from 'astronomia/data/vsop87Bmars';
import jupiterData from 'astronomia/data/vsop87Bjupiter';
import saturnData from 'astronomia/data/vsop87Bsaturn';
import uranusData from 'astronomia/data/vsop87Buranus';
import neptuneData from 'astronomia/data/vsop87Bneptune';
import { sphericalToCartesian } from '../utils';


export const EPHEMERIS_PLANETS: Record<string, Planet> = {
  mercury: new Planet(mercuryData),
  venus: new Planet(venusData),
  earth: new Planet(earthData),
  mars: new Planet(marsData),
  jupiter: new Planet(jupiterData),
  saturn: new Planet(saturnData),
  uranus: new Planet(uranusData),
  neptune: new Planet(neptuneData)
};


export class VsopPlanetProvider implements PositionProvider {
    constructor(private planetName: string) {}

    getPositionAU(timeMs: number): { x: number; y: number; z: number; } {
        const jd = timeMs / 86400000 + 2440587.5; // Convert to Julian Date

        const planet = EPHEMERIS_PLANETS[this.planetName];
        if (!planet) {
            throw new Error(`Unknown planet: ${this.planetName}`);
        }

        const { lon, lat, range } = planet.position2000(jd);
        const { x, y, z } = sphericalToCartesian(lon, lat, range);

        return { x:x, y: z, z: -y };
    }
}