class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let mymap = new Map();
        for(let item of nums){
            mymap.set(item, mymap.get(item) ? mymap.get(item) + 1 : 1);
        }
        for(let p of mymap.values()){
            if(p> 1){
                return true;
            }
        }
        return false;
    }
}
