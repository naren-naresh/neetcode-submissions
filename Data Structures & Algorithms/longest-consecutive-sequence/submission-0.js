class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
       const numSet = new Set(nums);

       let longest = 0;

       for(const num of numSet){ 
          if(!numSet.has(num - 1)){ // A number is the beginning of a consecutive sequence only when its previous number does not exist in the Set.
            let currentNum = num;
            let count = 1;

            while(numSet.has(currentNum + 1)){
                currentNum++;
                count++;
            }

            longest = Math.max(longest,count)
          }
       }

       return longest;
    }
}
