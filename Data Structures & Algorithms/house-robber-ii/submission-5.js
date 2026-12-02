class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length == 1) return nums[0];
        if (nums.length == 2) return Math.max(nums[0], nums[1]);
        const dp1 = new Array(nums.length-1).fill(0);
        const dp2 = new Array(nums.length-1).fill(0);
        dp1[0] = nums[1];
        dp1[1] = Math.max(nums[2], nums[1]);
        for (let i = 3; i < nums.length; i++) {
            dp1[i-1] = Math.max(nums[i]+dp1[i-3], dp1[i-2])
        }
        const op1 = Math.max(dp1[dp1.length-1], dp1[dp1.length-2])
        dp2[0] = nums[0];
        dp2[1] = Math.max(nums[1], nums[0]);
        for (let i = 2; i < nums.length-1; i++) {
            dp2[i] = Math.max(nums[i]+dp2[i-2], dp2[i-1])
        }
        const op2 = Math.max(dp2[dp2.length-1], dp2[dp2.length-2])
        return Math.max(op1, op2);
    }
}