var specialArray = function (a) {
    //      [3,5] -> 2

    // zero  elements >= 0
    // one   elements >= 1
    // two   elements >= 2
    // three elements >= 3
    // four  elements >= 4

    for (let i = 0; i <= a.length; i++) {
        if (a.filter(e => e >= i).length === i) {
            return i;
        }
    }

    return -1;
};
