class Solution {
    trap(height) {
        let n = height.length;
        let right = n-1;
        let maxi1 = Number.MIN_SAFE_INTEGER;
        let maxi = Number.MIN_SAFE_INTEGER;
        let leftMax = [];
        let rightMax = [];
        let ans= 0;
        for(let i=0; i<n; i++){
            if(height[i]>maxi1){
                maxi1 = height[i];
            }
            leftMax[i] = maxi1;
        }
        for(let i=n-1;i>=0; i--){
            if(height[i]>maxi){
                maxi = height[i];
            }
            rightMax[i]=maxi;
        }
        for(let i=0; i<=right;i++){
            ans= Math.min(rightMax[i],leftMax[i])-height[i] + ans;
        }
        return ans;
    }
}

// 0 2 0 3 1 0 1 3 2 1
// 0 2 2 3 3 3 3 3 3 3 
// 3 3 3 3 3 3 3 3 2 1 