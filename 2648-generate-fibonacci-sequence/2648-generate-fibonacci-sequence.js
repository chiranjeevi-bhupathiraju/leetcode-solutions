function* fibGenerator() {
    let f = 0
    yield f

    let s = 1
    yield s

    while (1) {
        let t = f + s
        yield t

        f = s
        s = t
    }
};

/**
 * const gen = fibGenerator();
 * gen.next().value; // 0
 * gen.next().value; // 1
 */
