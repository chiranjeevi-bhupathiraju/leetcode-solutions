var fairCandySwap = function (a, b) {
    // [1,1]   [2,2]
    let tot1 = a.reduce((sum, e) => sum + e, 0); // 2
    let tot2 = b.reduce((sum, e) => sum + e, 0); // 4

    let diff = tot2 - tot1;             // 4-2=2

    let diffHalf = (tot2 - tot1) / 2    // 2/2 = 1;

    // diffHalf (1) is extra in one & less in other

    //      give    e
    //      take    e + diffHalf

    let set = new Set(b);

    for (let e of a) {
        if (set.has(e + diffHalf)) {
            return [e, e + diffHalf];
        }
    }
};
