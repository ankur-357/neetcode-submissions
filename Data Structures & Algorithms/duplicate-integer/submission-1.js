class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let mymap = new Map();
        for(let i=0; i<nums.length; i++){
            if(mymap.has(nums[i])){
                return true;
            }
            mymap.set(nums[i], 1);
        }
        return false;
    }
}
