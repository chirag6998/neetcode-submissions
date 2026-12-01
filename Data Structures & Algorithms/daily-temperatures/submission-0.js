class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const result = new Array(temperatures.length).fill(0);
        const stack = [];

        for (let i = 0; i < temperatures.length; i++) {
            if (stack.length == 0) stack.push(i)
            else {
                let topElement = temperatures[stack[stack.length - 1]];
                while (temperatures[i] > topElement) {
                    const topIndex = stack[stack.length - 1]
                    stack.pop();
                    let warmerDays = i - topIndex;
                    result[topIndex] = warmerDays;
                    topElement = temperatures[stack[stack.length - 1]];
                }
                stack.push(i);
            }
        }
        return result;
    }
}
