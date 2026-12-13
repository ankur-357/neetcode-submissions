class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s, t) {
        let startIndex = 0;
        for (let i of s) {
            // Find the character 'i' in 't' starting from 'startIndex'
            let index = t.indexOf(i, startIndex);
            
            // If the character is not found, return false
            if (index === -1) return false;
            
            // Update startIndex to be after the current character found
            startIndex = index + 1;
        }
        return true;
    }
}
