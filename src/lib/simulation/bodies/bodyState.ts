export interface BodyState {
    type: 'planet' | 'star' | 'moon' | 'vessel',
    id: string, 
    positionAU: {x: number, y: number, z: number},
    priority: number,
    parentId?: string,

    positionProvider: PositionProvider|null,
}

