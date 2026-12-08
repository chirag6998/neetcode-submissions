class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        const dp = new Array(amount+1).fill(Infinity);
        dp[0] = 0;
        for (let i = 1; i <= amount; i++) {
            let minWays = Infinity
            for (let coin of coins) {
                if (coin <= i) {
                    minWays = Math.min(minWays, 1 + dp[i-coin]);
                }
            }
          dp[i] = minWays;
        }
        return dp[amount] == Infinity ? -1 : dp[amount]
    }
}