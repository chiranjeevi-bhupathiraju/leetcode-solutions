var distinctAverages = function (a) {
    let n = a.length;

    a.sort((a, b) => a - b);

    let set = new Set();

    for (let i = 0, j = n - 1; i < j; i++, j--) {
        // distinct avgs of first,last, 2nd,last2nd, etc
        set.add((a[i] + a[j]) / 2);
    }

    return set.size;
};
