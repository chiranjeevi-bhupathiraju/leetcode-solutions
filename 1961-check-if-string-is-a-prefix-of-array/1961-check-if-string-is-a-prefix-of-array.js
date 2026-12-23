const isPrefixString = function (s, words) {
    let prefixStr = ''

    for (const w of words) {
        prefixStr += w

        if (prefixStr === s) {
            return true
        }
    }

    return false
}
