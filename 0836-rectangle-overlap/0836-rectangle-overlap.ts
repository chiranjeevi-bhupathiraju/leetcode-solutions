function isRectangleOverlap(rec1: number[], rec2: number[]): boolean {
    const [x1Min, y1Min, x1Max, y1Max] = rec1;
    const [x2Min, y2Min, x2Max, y2Max] = rec2;

    let xInBetween = (x1Min < x2Max && x1Max > x2Min)
    let yInBetween = (y1Min < y2Max && y1Max > y2Min)

    return xInBetween && yInBetween
};
