function minQueenMoves(
    [sr, sc]: number[], [tr, tc]: number[]
): number {
    // same loc
    if (sr === tr && sc === tc) return 0

    // same row/col +
    if (sr === tr || sc === tc) return 1

    // same diag x
    if (Math.abs(sr - tr) === Math.abs(sc - tc)) return 1

    // not on + and x
    return 2
};
