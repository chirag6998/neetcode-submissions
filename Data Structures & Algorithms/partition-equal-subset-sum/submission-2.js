class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const totalSum = nums.reduce((sum,num) => sum+num, 0);
        if (totalSum%2 !== 0) return false;
        const target = totalSum/2;
        const dp = new Array(nums.length+1).fill(false);
        dp[0] = true;
        for (let num of nums) {
            for (let j = target; j >= num; j--) {
                dp[j] = dp[j] || dp[j-num]
            }
        }
        return dp[target];
    }
}
