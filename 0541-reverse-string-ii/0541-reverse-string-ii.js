var reverseStr = function (s, k) {
    let a = [...s];

    for (let i = 0; i < a.length; i += 2 * k) {
        let L = i;
        let R = Math.min(i + k - 1, a.length - 1);

        while (L < R) {
            [a[L], a[R]] = [a[R], a[L]];
            L++;
            R--;
        }
    }

    return a.join('');
};
