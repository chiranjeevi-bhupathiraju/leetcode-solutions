var removePalindromeSub = function (s) {
    if (isPalindrome(s)) {
        return 1
    }

    return 2 // remove all As, then remove all Bs
};

var isPalindrome = function (x) {
    const s = '' + x;
    const t = s.split('').reverse().join('');
    return s === t;
};
