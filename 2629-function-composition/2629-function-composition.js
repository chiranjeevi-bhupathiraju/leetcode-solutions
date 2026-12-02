var compose = function (functionArr) {
    return function (x) {
        let res = x

        for (let i = functionArr.length - 1; i >= 0; i--) {
            let fn = functionArr[i]
            res = fn(res)
        }

        return res
    }
};

/**
 * const fn = compose([x => x + 1, x => 2 * x])
 * fn(4) // 9
 */
