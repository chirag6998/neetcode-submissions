class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        const sum = nums.reduce((acc, num) => {
            return num+acc
        }, 0);
        if (Math.abs(target) > sum) return 0;
        const p = (sum + target)/2
        if ((sum + target) % 2 !== 0) return 0;
        const dp = new Array(p+1).fill(0);
        dp[0] = 1;
        for (let num of nums) {
            for (let i = p; i >= num; i--) {
                dp[i] = dp[i] + dp[i-num];
            }
        }
        return dp[p];
    }
}
