class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        nums = nums.concat(nums);
        return nums;
    }
}
