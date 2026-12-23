var isPrefixOfWord = function (s, searchWord) {
    let words = s.split(' ');

    for (let i = 0; i < words.length; i++) {
        let w = words[i]

        if (w.startsWith(searchWord)) {
            return i + 1;
        }
    }

    return -1;
};
