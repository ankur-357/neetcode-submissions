class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        let mymap = new Map();
        for(let item of s){
            mymap.set(item, mymap.has(item)? mymap.get(item)+1 : 1);
        }
        for(let item of t){
            if(mymap.has(item)){
                if(mymap.get(item)===0){
                    return false;
                }
                else{
                    mymap.set(item, mymap.get(item)-1);
                }
            }else{
                return false;
            }
        }
        return true;
    }
}
