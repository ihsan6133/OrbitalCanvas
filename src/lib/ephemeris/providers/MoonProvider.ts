import { VsopPlanetProvider } from "./VsopPlanetProvider";
import moonPosition from 'astronomia/moonposition';

export class MoonProvider implements PositionProvider {

    earthPlanetProvider: VsopPlanetProvider;

    constructor() {
        this.earthPlanetProvider = new VsopPlanetProvider('earth');
    }

    getPositionAU(timeMs: number): { x: number; y: number; z: number; } {
        const jd = timeMs / 86400000 + 2440587.5; // Convert to Julian Date
        
        const moon = moonPosition.position(jd);

        const rAu = moon.range / 149597870.7;
        // Convert spherical → cartesian (AU)
        const moonGeoEcl = {
            x: rAu * Math.cos(moon.lat) * Math.cos(moon.lon),
            y: rAu * Math.cos(moon.lat) * Math.sin(moon.lon),
            z: rAu * Math.sin(moon.lat)
        };

        
        const moonEcl = {
            x: moonGeoEcl.x,
            y: moonGeoEcl.z,
            z: -moonGeoEcl.y
        }
        // Earth heliocentric ecliptic
        const earthHelioEcl = this.earthPlanetProvider.getPositionAU(timeMs);

        
        
        // Vector addition
        return {
            x: earthHelioEcl.x + moonEcl.x,
            y: earthHelioEcl.y + moonEcl.y,
            z: earthHelioEcl.z + moonEcl.z
        };

    }
}