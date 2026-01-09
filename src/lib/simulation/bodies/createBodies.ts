import type { BodyDefinition } from "$lib/config/bodies/body.schema";
import { MoonProvider } from "$lib/ephemeris/providers/MoonProvider";
import { VsopPlanetProvider } from "$lib/ephemeris/providers/VsopPlanetProvider";
import type { BodyState } from "./bodyState";

export function createBodies(defs: BodyDefinition[]): BodyState[] {
    return defs.map(def=> {

        let positionProvider = null;
        if (def.ephemeris && def.ephemeris.model == 'vsop87') {
            positionProvider = new VsopPlanetProvider(def.ephemeris.body);
        } else if (def.ephemeris && def.ephemeris.model == 'moonposition') {
            positionProvider = new MoonProvider();
        }
        return {
            type: def.type,
            id: def.id,
            positionAU: {x: 0, y: 0, z: 0},
            priority: def.render.priority,
            positionProvider,
            parentId: def.parentId,
        }
    });
}