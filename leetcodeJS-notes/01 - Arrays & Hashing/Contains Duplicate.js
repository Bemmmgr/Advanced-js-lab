// Given an integer array nums, 
// return true if any value appears more than once in the array, 
// otherwise return false.

// Approach 1: Brute Force - Time: O(n^2) , Space: O(1)
class Solution1 {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for (let i = 0; i < nums.length; i++) {
            for (let j = i + 1; j < nums.length; j++) {
                if (nums[i] === nums[j]) {
                    return true;
                }
            }
        }
        return false;
    }
}

// Approach 2: Sorting - Time: O(n log n), Space: O(1)
class Solution2 {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        nums.sort((a, b) => a - b);
        for (let i = 1; i < nums.length; i++) {
            if (nums[i] === nums[i - 1]) {
                return true;
            }
        }
        return false;
    }
}

// Approach 3: Using Hashing Set - Time: O(n), Space: O(n)
class Solution3 {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const seen = new Set();
        for (const num of nums) {
            if (seen.has(num))
                return true;

            seen.add(num);
        }
        return false;
    }
}

// Approach 4: One-liner Set comparison - Time: O(n), Space: O(n)
class Solution4 {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        return new Set(nums).size !== nums.length;
    }
}

let Test = new Solution3();
console.log(Test.hasDuplicate([1, 2, 3, 1]));
