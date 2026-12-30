var maxCount = function (m, n, ops) {
    let minr = m
    let minc = n

    for (let [r, c] of ops) {
        minr = Math.min(minr, r)
        minc = Math.min(minc, c)
    }

    return minr * minc
};
