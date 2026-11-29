var intersect = function (a, b) {
    let m = a.length
    let n = b.length

    a.sort((a, b) => a - b)
    b.sort((a, b) => a - b)

    let res = []

    for (let i = 0, j = 0; i < m && j < n;) {
        if (a[i] === b[j]) {
            res.push(a[i])
            i++
            j++
        } else if (a[i] < b[j]) {
            i++
        } else {
            j++
        }
    }

    return res
}
