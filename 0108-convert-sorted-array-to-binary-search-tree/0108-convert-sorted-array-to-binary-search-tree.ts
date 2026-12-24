function sortedArrayToBST(a: number[]): TreeNode | null {
    let n = a.length

    function dfs(l, h) {
        if (l > h) return null

        let mid = Math.trunc((l + h) / 2)
        return new TreeNode(a[mid], dfs(l, mid - 1), dfs(mid + 1, h))
    }

    return dfs(0, n - 1)
};
