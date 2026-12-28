var arrangeCoins = function (n) {
    let sum = 0

    for (rowCoins = 1; ; rowCoins++) {
        sum += rowCoins

        if (sum > n) {
            return rowCoins - 1
        }
    }
};
