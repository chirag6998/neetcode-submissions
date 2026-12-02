class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length == 1) return nums[0];
        const dp = new Array(nums.length).fill(0);
        dp[0] = nums[0];
        dp[1] = Math.max(nums[1], dp[0]);
        for (let i = 2; i < nums.length; i++) {
            const rob = nums[i] + dp[i-2];
            const skip = dp[i-1];
            dp[i] = Math.max(rob, skip);
        }
        return Math.max(dp[dp.length-1], dp[dp.length-2]);
    }
}
