var splitNum = function (num) {
    const digits = ('' + num).split('').sort()

    let s1 = ''
    let s2 = ''

    digits.forEach((e, i) => {
        if (i % 2 === 0) s1 += e
        else s2 += e
    })

    return +s1 + +s2
}
