class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const result = [];
        // sort the array in ascending order
        nums.sort((a,b) => a-b);

        for(let i =0; i< nums.length - 2; i++){
            //skip duplicate first elements
            if(i>0 && nums[i] === nums[i - 1]){
                continue;
            }

            let left = i + 1;
            let right = nums.length -1;

            while(left < right) {
                const sum = nums[i] + nums[left] + nums[right];
                 if (sum === 0) {

                // Store valid triplet
                result.push([
                    nums[i],
                    nums[left],
                    nums[right]
                ]);

                left++;
                right--;

                // Skip duplicate left elements
                while (
                    left < right &&
                    nums[left] === nums[left - 1]
                ) {
                    left++;
                }

                // Skip duplicate right elements
                while (
                    left < right &&
                    nums[right] === nums[right + 1]
                ) {
                    right--;
                }

            } else if (sum < 0) {

                // Need a larger sum
                left++;

            } else {

                // Need a smaller sum
                right--;
            }

            }
        }
     return result;
    }
}
