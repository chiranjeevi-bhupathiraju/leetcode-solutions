function parseInt_(s) {
    let isNeg = false

    if (
        (s[0] === '+' && s[1] === '+') ||
        (s[0] === '+' && s[1] === '-') ||
        (s[0] === '-' && s[1] === '+') ||
        (s[0] === '-' && s[1] === '-')
    ) {
        return 0
    }

    if (s[0] === '-') {
        isNeg = true
        s = s.slice(1)
    }
    if (s[0] === '+') {
        s = s.slice(1)
    }

    // '123abc'
    // 'abc'
    let n = 0
    for (let ch of s) {
        let d = 0
        switch (ch) {
            case '0': d = 0; break
            case '1': d = 1; break
            case '2': d = 2; break
            case '3': d = 3; break
            case '4': d = 4; break
            case '5': d = 5; break
            case '6': d = 6; break
            case '7': d = 7; break
            case '8': d = 8; break
            case '9': d = 9; break
            default:
                break
        }
        if ('0123456789'.includes(ch)) {
            n = n * 10 + d
        } else {
            break
        }
    }

    if (isNeg) return -n
    return n
}

function myAtoi(s: string): number {
    s = s.trimStart()

    let [lb, ub] = [-(2 ** 31), (2 ** 31) - 1];

    let n = parseInt_(s)
    if (isNaN(n)) {
        return 0
    }

    if (s[0] === '-') {
        // -ve
        if (n < lb) {
            n = lb
        }
    } else {
        // +ve
        if (n > ub) {
            n = ub
        }
    }

    return n
};
