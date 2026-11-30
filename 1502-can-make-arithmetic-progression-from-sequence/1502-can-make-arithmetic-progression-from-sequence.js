var canMakeArithmeticProgression = function (a) {
    a.sort((a, b) => a - b);

    let diff = a[1] - a[0]

    for (let i = 1; i < a.length; i++) {
        let ndiff = a[i] - a[i - 1]

        if (ndiff != diff) {
            return false;
        }
    }

    return true;
};
