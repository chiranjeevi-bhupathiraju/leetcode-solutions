var unequalTriplets = function (a) {
    let n = a.length
    let ct = 0

    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++)
            for (let k = j + 1; k < n; k++)
                if (
                    a[i] !== a[j] &&
                    a[i] !== a[k] &&
                    a[j] !== a[k]
                ) {
                    ct++
                }

    return ct;
};

var unequalTriplets2222 = function (a) {
    let map = new Map()

    for (let e of a) {
        map.set(e, (map.get(e) || 0) + 1)
    }

    let pre = 0
    let ct = 0
    let suf = a.length

    for (let f of map.values()) {
        // for curr calculation
        suf -= f
        ct += pre * f * suf

        pre += f // for next
    }

    return ct;
};
