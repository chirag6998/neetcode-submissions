class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];

        for (let i = 0; i < s.length; i++) {
            if (s[i] === "(" || s[i] === "[" || s[i] === "{") {
                stack.push(s[i]);
            } else {
                if (stack.length === 0) return false;

                const top = stack[stack.length - 1];

                if (
                    (s[i] === ")" && top !== "(") ||
                    (s[i] === "]" && top !== "[") ||
                    (s[i] === "}" && top !== "{")
                ) {
                    return false;
                }

                stack.pop();
            }
        }

        return stack.length === 0;
    }
}