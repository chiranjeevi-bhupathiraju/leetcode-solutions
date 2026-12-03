var absDifference = function (a, k) {
    let n = a.length;

    a.sort((a, b) => a - b);

    let pre = 0;
    let suf = 0;

    for (let i = 0; i < k; i++) {
        pre += a[i];
        suf += a[n - 1 - i];
    }

    return Math.abs(pre - suf);
};
