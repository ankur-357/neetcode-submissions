class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        let maxi = arr[arr.length-1];
        for(let i=arr.length-2; i>=0; i--){
                let temp = arr[i];
                arr[i] = maxi;
                maxi = Math.max(maxi, temp);
        }
        arr[arr.length-1] = -1;
        return arr;
    }
}
