var getCommon = function (a, b) {
    let m = a.length;
    let n = b.length;

    // a & b are sorted

    for (let i = 0, j = 0; i < m && j < n;) {
        if (a[i] < b[j]) {
            i++;
        } else if (b[j] < a[i]) {
            j++;
        } else {
            return a[i];
        }
    }

    return -1;
};

var getCommon22222 = function (a, b) {
    const setA = new Set(a);

    for (let eb of b) {
        if (setA.has(eb)) {
            return eb // a & b are sorted
        }
    }

    return -1;
};
