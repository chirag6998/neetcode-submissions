class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        const op = new Set(["+", "-", "*", "/"]);
        for (let i = 0; i < tokens.length; i++) {
            if (op.has(tokens[i])) {
                let num1 = stack[stack.length - 1];
                let num2 = stack[stack.length - 2];
                stack.pop();
                stack.pop();
            
                if (tokens[i] == "+") {
                    stack.push(num2+num1);
                } else if (tokens[i] == "*") {
                    stack.push(num2*num1);
                } else if (tokens[i] == "-") {
                    stack.push(num2-num1);
                } else {
                    stack.push(Math.trunc(num2/num1));
                }
            } else stack.push(Number(tokens[i]));
        }
        return stack[0];
    }
}
