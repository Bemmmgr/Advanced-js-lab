// Given two strings s and t, 
// return true if the two strings are anagrams of each other, 
// otherwise return false.

// Two strings are anagrams if they contain the same characters, 
// with each character appearing the same number of times, regardless of order.

// Solution 1: Sorting
class Solution1 {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length)
            return false;

        let sSort = s.split('').sort().join();
        let tSort = t.split('').sort().join();
        return sSort == tSort;
    }
}

// Solution 2: Hash Map
class Solution2 {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length)
            return false;

        const countS = {};
        const countT = {};

        for (let i = 0; i < s.length; i++) {
            countS[s[i]] = (countS[s[i]] || 0) + 1;
            countT[t[i]] = (countT[t[i]] || 0) + 1;
        }

        for (const key in countS) {
            if (countS[key] != countT[key]) {
                return false;
            }
        }
        return true;
    }
}
