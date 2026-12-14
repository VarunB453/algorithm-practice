/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
    const m = grid.length, n = grid[0].length;

    const count = (start, step) => {
        const dp = new Array(n).fill(0);
        let total = 0;

        for (let i = start; i >= 0 && i < m; i += step) {
            let prev = 0;
            for (let j = 0; j < n; j++) {
                const cur = dp[j];
                if (grid[i][j] === 0) {
                    dp[j] = 0;
                } else {
                    if (j > 0 && j < n - 1) {
                        dp[j] = Math.min(prev, cur, dp[j + 1]) + 1;
                    } else {
                        dp[j] = 1;
                    }
                    total += dp[j] - 1;
                }
                prev = cur;
            }
        }
        return total;
    };

    return count(m - 1, -1) + count(0, 1);
};
