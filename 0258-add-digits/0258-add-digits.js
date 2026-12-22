const sumOfTheDigits = (n) => {
    let sum = 0
    while (n > 0) {
        sum += n % 10
        n = Math.trunc(n / 10)
    }
    return sum
}

var addDigits = function (num) {
    while (num >= 10) {
        num = sumOfTheDigits(num)
    }
    return num
};

var addDigits222 = function (num) {

    while (1) {
        let s = '' + num

        let sum = 0
        for (let ch of s) {
            sum += +ch
        }
        if (sum <= 9) return sum

        num = sum
    }
};
