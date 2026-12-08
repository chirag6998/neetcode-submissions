class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        const dp = new Array(s.length + 1).fill(0);
        dp[0] = 1;
        for (let i = 1; i <= s.length; i++) {
            if (Number(s[i-1]) > 0 && Number(s[i-1]) <= 9) {
                dp[i] = dp[i] + dp[i-1]
            }
            if (i > 1 && (Number(s.substring(i-2, i)) > 9 && Number(s.substring(i-2, i)) <= 26)) { 
              dp[i] = dp[i] + dp[i-2]
            }
        }
        // console.log(dp)
        return dp[dp.length - 1];
    }
}