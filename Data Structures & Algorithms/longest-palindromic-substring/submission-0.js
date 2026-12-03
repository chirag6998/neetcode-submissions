class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let longest = "";
        for (let i = 0; i < s.length; i++) {
            let left = i;
            let right = i;
            //Check old palindrome
            while (left >= 0 && right < s.length) {
                if (s[left] === s[right]) {
                    let substring = s.substring(left, right+1)
                    if (substring.length > longest.length) {
                        longest = substring;
                    }
                    left--;
                    right++;
                } else break;
            }
            //Check even palindrome
            let leftE = i;
            let rightE = i+1;
            while (leftE >= 0 && rightE < s.length) {
                if (s[leftE] === s[rightE]) {
                    let substring = s.substring(leftE, rightE+1)
                    if (substring.length > longest.length) {
                        longest = substring;
                    }
                    leftE--;
                    rightE++;
                } else break;
            }
        }
        return longest;
    }
}
