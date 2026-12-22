var convertToBase7 = function (n) {
    let isNeg = 0;

    if (n < 0) {
        isNeg = 1;
        n = -n;
    }

    let a = [];

    while (n) {
        a.push(n % 7);
        n = Math.trunc(n / 7);
    }

    a = a.reverse()

    let s = a.join("")
    if (s === '') s = '0'
    if (isNeg) s = '-' + s

    return s
};
