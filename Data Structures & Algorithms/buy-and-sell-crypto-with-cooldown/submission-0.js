class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let hold = -prices[0];
        let sold = 0;
        let rest = 0;

        for (let i = 1; i < prices.length; i++) {
            hold = Math.max(hold, rest-prices[i]);
            rest = Math.max(rest, sold);
            sold = hold + prices[i];
        }

        return Math.max(hold, sold, rest);
    }
}
