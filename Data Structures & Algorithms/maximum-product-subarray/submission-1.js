class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let maxP = nums[0];
        let minP = nums[0];
        let result = Math.max(maxP, minP);
        
        for (let i = 1; i < nums.length; i++) {
            let newMaxP = Math.max(nums[i], nums[i]*maxP, nums[i]*minP);
            let newMinP = Math.min(nums[i], nums[i]*maxP, nums[i]*minP);
            maxP = newMaxP;
            minP = newMinP;
            result = Math.max(result, maxP, minP);
        }

        return result;
    }
}