class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let right = heights.length - 1;
        let maxWater = 0;

        while(left < right) {
            const width = right - left;
            const currentHeight = Math.min(heights[left], heights[right]);
            const currentArea = width * currentHeight;

            if(currentArea > maxWater){
                maxWater = currentArea;
            }

            //Move the pointer pointing to the shorter bar
            if(heights[left] < heights[right]){
                left++;
            }else {
                right--;
            }
        }
        return maxWater;
    }
}
