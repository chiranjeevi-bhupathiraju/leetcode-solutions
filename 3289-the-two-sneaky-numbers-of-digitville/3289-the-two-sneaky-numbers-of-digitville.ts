function getSneakyNumbers(a: number[]): number[] {
    let res = []
    let set = new Set()

    for (let e of a) {
        if (set.has(e)) {
            res.push(e)
        } else {
            set.add(e)
        }
    }

    return res
};
