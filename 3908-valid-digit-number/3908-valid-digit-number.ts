function validDigit(n: number, x: number): boolean {
    let s = n.toString()
    let t = x.toString()

    if (s.includes(t) && !s.startsWith(t))
        return true

    return false
};
