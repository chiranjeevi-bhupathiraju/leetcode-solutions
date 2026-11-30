var sortedSquares = function (a) {
    return a
        .map(x => Math.abs(x))
        .sort((a, b) => a - b)
        .map(x => x * x);
};
