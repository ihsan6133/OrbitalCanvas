interface PositionProvider {
    /**
     * 
     * @param timeMs time point in unix epoch.
     */
    getPositionAU(timeMs: number): {x: number, y: number, z: number};
}