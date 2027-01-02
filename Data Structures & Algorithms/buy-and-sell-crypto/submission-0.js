class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice = prices[0];
        let maxProfit = 0;

        for(let i = 1; i < prices.length; i++){
            const currentPrice = prices[i];

            // if(currentPrice < minPrice) {
                minPrice = Math.min(currentPrice,minPrice)// Found a new cheapest day to buy
            // }else{
               const profit = currentPrice - minPrice;

                maxProfit = Math.max(profit,maxProfit)
            // }
        }
        return maxProfit;
    }
}
