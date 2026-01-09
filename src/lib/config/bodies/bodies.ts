import type { BodyDefinition } from "./body.schema";

export const BODY_DEFINITIONS: BodyDefinition[] = [
    {
        id: 'sun',
        type: 'star',
        radiusKm: 696342,
        render: {
            color: 0x9b6ab2,
            priority: 100,
        }
    },
    {
        id: 'mercury',
        type: 'planet',
        radiusKm: 2440,
        ephemeris: {
            model: 'vsop87',
            body: 'mercury',
            orbitalPeriod: 88,
        },
        render: {
            color: 0x9b6ab2,
            priority: 40,
        }
    },
    {
        id: 'venus',
        type: 'planet',
        radiusKm: 6052,
        ephemeris: {
            model: 'vsop87',
            body: 'venus',
            orbitalPeriod: 225,
        },
        render: {
            color: 0x94640e,
            priority: 40,
        }
    },
    {
        id: 'earth',
        type: 'planet',
        radiusKm: 6371,
        ephemeris: {
            model: 'vsop87',
            body: 'earth',
            orbitalPeriod: 365,
        },
        render: {
            color: 0x34b5df,
            priority: 70,
        }
    },
    {
        id: 'moon',
        type: 'moon',
        radiusKm: 1737.5,
        parentId: 'earth',
        ephemeris: {
            model: 'moonposition',
            body: 'moon',
            orbitalPeriod: 27.3,
        },
        render: {
            color: 0xaaaaaa,
            priority: 50
        }
    },
    {
        id: 'mars',
        type: 'planet',
        radiusKm: 3390,
        ephemeris: {
            model: 'vsop87',
            body: 'mars',
            orbitalPeriod: 687,
        },
        render: {
            color: 0x854316,
            priority: 40,
        }
    },
    {
        id: 'jupiter',
        type: 'planet',
        radiusKm: 69911,
        ephemeris: {
            model: 'vsop87',
            body: 'jupiter',
            orbitalPeriod: 4333,
        },
        render: {
            color: 0xbc7862,
            priority: 40,
        }
    },
    {
        id: 'saturn',
        type: 'planet',
        radiusKm: 58232,
        ephemeris: {
            model: 'vsop87',
            body: 'saturn',
            orbitalPeriod: 10759,
        },
        render: {
            color: 0xcfbb95,
            priority: 40,
        }
    },
    {
        id: 'uranus',
        type: 'planet',
        radiusKm: 25362,
        ephemeris: {
            model: 'vsop87',
            body: 'uranus',
            orbitalPeriod: 30687,
        },
        render: {
            color: 0x7ba2af,
            priority: 40,
        }
    },
    {
        id: 'neptune',
        type: 'planet',
        radiusKm: 24622,
        ephemeris: {
            model: 'vsop87',
            body: 'neptune',
            orbitalPeriod: 60190,
        },
        render: {
            color: 0x647dca,
            priority: 40,
        }
    }
]