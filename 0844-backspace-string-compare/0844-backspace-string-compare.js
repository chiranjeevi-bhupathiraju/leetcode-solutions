var backspaceCompare = function (s, t) {
    return typeKeys(s) == typeKeys(t);
};

function typeKeys(s) {

    let stack = []

    for (let e of s) {
        if (e === '#') {
            stack.pop()
        } else {
            stack.push(e)
        }
    }

    return stack.join("")
}
