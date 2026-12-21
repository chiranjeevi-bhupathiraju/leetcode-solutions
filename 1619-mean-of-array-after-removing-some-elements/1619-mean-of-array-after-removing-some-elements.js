
var trimMean = function (a) {
    let n = a.length
    // remove 5% smallest & biggest
    let fivePercentNumbers = (5 / 100) * n

    a.sort((a, b) => a - b)

    while (fivePercentNumbers--) {
        a.shift()
        a.pop()
    }

    // update n
    n = a.length

    let avg = a.reduce((s, e) => s + e, 0) / n
    return avg
}
