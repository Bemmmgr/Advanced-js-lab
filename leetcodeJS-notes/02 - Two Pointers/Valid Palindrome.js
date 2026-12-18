// Given a string s, return true if it is a palindrome, 
// otherwise return false.
// A palindrome is a string that reads the same forward and backward. 
// It is also case-insensitive and ignores all non-alphanumeric characters.
// Note: Alphanumeric characters consist of letters (A-Z, a-z) and numbers (0-9).

// 1. Reverse String
class Solution1 {
    /**
     * Check if a character is alphanumeric
     * @param {char} char
     * @return {boolean}
     */
    isAlphanumeric(char) {
        return (
            (char >= 'a' && char <= 'z') ||
            (char >= 'A' && char <= 'Z') ||
            (char >= '0' && char <= '9')
        );
    }

    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let newStr = '';
        for (let c of s) {
            if (this.isAlphanumeric(c)) {
                newStr += c.toLowerCase();
            }
        }

        // split('')（字符串 → 数组）翻转 join(''):(数组 → 字符串）
        return newStr === newStr.split('').reverse().join('');
    }
}

// 2. Two Pointers
class Solution2 {
    /**
     * @param {char} c
     * @return {boolean}
     */
    alphaNum(c) {
        return (
            (c >= 'A' && c <= 'Z') ||
            (c >= 'a' && c <= 'z') ||
            (c >= '0' && c <= '9')
        );
    }

    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0, r = s.length - 1;

        while (l < r) {
            while (l < r && !this.alphaNum(s[l])) {
                l++;
            }
            while (l < r && !this.alphaNum(s[r])) {
                r--;
            }

            if (s[l].toLowerCase() !== s[l].toLowerCase()) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }
}
