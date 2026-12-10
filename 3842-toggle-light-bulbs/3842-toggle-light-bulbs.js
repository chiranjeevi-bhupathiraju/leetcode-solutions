var toggleLightBulbs = function (a) {
    const set = new Set()

    // Input: bulbs = [10,30,20,10]
    // Output:        [20,30]
    //      delete even duplicates, sort

    for (const bulb of a) {
        if (set.has(bulb))
            set.delete(bulb)
        else
            set.add(bulb)
    }

    return [...set].sort((a, b) => a - b)
}
