class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        const dp = new Array(cost).fill(0);
        dp[0] = cost[0];
        dp[1] = cost[1];
        for (let i = 2; i < cost.length; i++) {
            dp[i] = cost[i] + Math.min(dp[i-1], dp[i-2])
        }
        return Math.min(dp[dp.length-1], dp[dp.length-2]);
    }
}
