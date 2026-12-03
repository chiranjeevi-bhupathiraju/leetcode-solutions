var findFinalValue = function (a, k) {
    a = a.filter(e => e % k === 0)

    let set = new Set(a);

    while (set.has(k)) {
        k = k << 1; // multiples of k
    }

    return k;
};
