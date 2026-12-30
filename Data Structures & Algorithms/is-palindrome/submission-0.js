class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */


    isPalindrome(s) {

        function isAlphaNumberic(char){
            const code = char.charCodeAt(0);
            return (
            (code >=48 && code <= 57) || // 0 to 9 range
            (code >=65 && code <= 90) || // A to Z range
            (code >=97 && code <= 122)   // a to z range
            );
        }

        let left = 0;
        let right = s.length - 1;

        while(left < right) {
            //skip non-alphanumeric char from left
            while(left < right && !isAlphaNumberic(s[left])){
                left ++;
            }
              //skip non-alphanumeric char from right 
            while(left < right && !isAlphaNumberic(s[right])){
                right --;
            }

            if(s[left].toLowerCase() !== s[right].toLowerCase()){
                return false;
            }

            left ++;
            right --;
        }
        return true;
    }
}
