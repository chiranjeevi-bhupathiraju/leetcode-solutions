var findIndices = function (a, iDiff, vDiff) {
    let n = a.length

    for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {

            if (
                Math.abs(i - j) >= iDiff && //
                Math.abs(a[i] - a[j]) >= vDiff
            ) {
                return [i, j];
            }
        }
    }

    return [-1, -1];
};
