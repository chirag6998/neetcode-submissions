class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let count = 0;
        for (let i = 0; i < s.length; i++) {
            checkPalindrome(i, i)
            checkPalindrome(i, i+1)
        }

        function checkPalindrome(left, right) {
            while (left >= 0 && right < s.length) {
                if (s[left] === s[right]) {
                    count++;
                    left--;
                    right++;
                } else break;
            }
        }

        return count;
    }
}
