class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let n = nums.length;
        let j = n;
        for(let i=0;i<n; i++){
            nums[j] = nums[i];
            j++;
        }
        return nums;
    }
}
