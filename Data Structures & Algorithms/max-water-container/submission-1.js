class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let n = heights.length;
        let left=0;
        let right;
        let maxi=0;
        for(left=0; left<n; left++){
            right = n-1;
            while(right>=0){
            let res = Math.min(heights[left], heights[right])*(right-left);
            maxi = Math.max(maxi, res);
            right--;
            }
        }
        return maxi;
    }
}

//1 7 2 5 4 7 3 6
//1 7 7 7 7 7 7 7 
//7 7 7 7 7 7 6 6
//min(l, r)*(r-l+1)
// r--;