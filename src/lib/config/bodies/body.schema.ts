export interface BodyDefinition {
    id: string;

    type: 'planet' | 'moon' | 'star' | 'vessel',
    radiusKm: number;
    massKg?: number;


    // The id off the parent body this body orbits, if applicable.
    parentId?: string;

    ephemeris?: {
        model: 'vsop87' | 'moonposition';
        body: string;
        orbitalPeriod?: number; // Orbital period in days of the body.
    }

    render: RenderConfig
}

export interface RenderConfig {
    color: number,
    priority: number,
}