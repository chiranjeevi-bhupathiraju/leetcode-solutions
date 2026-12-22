var addStrings = function (str1, str2) {
    let m = str1.length,
        n = str2.length,
        carry = 0,
        rem,
        sumStr = "";

    for (
        let i = m - 1, j = n - 1;
        i >= 0 || j >= 0 || carry > 0; // while either number or carry exists
        i--, j--
    ) {
        let sum =
            (str1[i] ? +str1[i] : 0) + // take str1 digit, if exists
            (str2[j] ? +str2[j] : 0) + // take str2 digit, if exists
            carry;

        rem = sum % 10;
        carry = Math.trunc(sum / 10);
        sumStr = rem + sumStr;
    }

    return sumStr;
};
