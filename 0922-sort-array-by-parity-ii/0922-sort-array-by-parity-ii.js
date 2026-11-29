var sortArrayByParityII = function (a) {
    // even indexes (i), find  odd
    //  odd indexes (j), find even
    //  swap
    let n = a.length

    for (let i = 0, j = 1; i < n; i += 2) {
        if (a[i] % 2 === 1) {
            for (; a[j] % 2 === 1; j += 2) { }
            if (i < n && j < n) {
                [a[i], a[j]] = [a[j], a[i]];
            }
        }
    }

    return a;
};
