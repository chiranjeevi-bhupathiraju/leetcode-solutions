function searchBST(root: TreeNode | null, targetVal: number): TreeNode | null {
    let maxd = 0

    function dfs(n) {
        if (!n) return null

        if (n.val === targetVal) return n

        if (n.val < targetVal) {
            return dfs(n.right)
        } else {
            return dfs(n.left)
        }
    }

    return dfs(root)
};
