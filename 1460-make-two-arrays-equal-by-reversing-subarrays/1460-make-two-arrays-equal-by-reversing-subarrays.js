var canBeEqual = function (a, b) {
    a.sort((a, b) => a - b);
    b.sort((a, b) => a - b);

    for (let i = 0; i < b.length; i++) {

        if (a[i] !== b[i]) {
            return false;
        }

    }

    return true;
};
