var largestInteger = function (num) {
    const digits = String(num).split('').map(Number);

    // extract all evens & odds and desc sort
    const evens =
        digits.filter(x => x % 2 === 0).sort((a, b) => b - a);
    const odds =
        digits.filter(x => x % 2 === 1).sort((a, b) => b - a);

    // take evens and odds in desc, based on original digits are even/odd
    let i = 0, j = 0;

    return +digits
        .map(x => x % 2 === 0 ? evens[i++] : odds[j++])
        .join('');
};
