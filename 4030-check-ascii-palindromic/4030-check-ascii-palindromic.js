var isPalindromic = function (s) {
    let t = ''

    for (let ch of s) {
        t += asciiBinaryPad8(ch)
    }

    return isPalindrome(t)
};

function isPalindrome(s) {
    let t = s
        .split("")
        .reverse()
        .join("")
    return s === t
};

const ascii = (ch) => ch.charCodeAt(0);

const asciiBinaryPad8 = ch => ascii(ch).toString(2).padStart(8, '0')
