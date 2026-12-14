var findLHS = function (a) {
    // all possible subsequence allowed - order does not matter?
    a.sort((x, y) => x - y);

    let max = 0;
    let i = 0;

    for (let j = 0; j < a.length; j++) {
        // move up smaller i ele, closer to bigger j ele
        for (; a[j] - a[i] > 1; i++) {
        }

        // subarray is harmonious, max-min=1
        if (a[j] - a[i] === 1) {
            max = Math.max(max, j - i + 1);
        }
    }

    return max;
};
