// we need to consider two things in palidrome while writing which is need to calculate for both odd and even length
function longestPalindrome(s) {
  let max = 0;
  let res = "";

  function isPalindrome(left, right) {
    while (left >= 0 && right <= s.length && s[left] === s[right]) {
      const curLen = right - left + 1;
      if (curLen > max) {
        res = s.substring(left, right + 1);
        max = curLen;
      }

      left--;
      right++;
    }
  }

  for (let i = 0; i < s.length; i++) {
    // odd length
    isPalindrome(i, i);

    // even length
    isPalindrome(i, i + 1);
  }
  return res;
}

console.log(longestPalindrome("babad"));
console.log(longestPalindrome("cbbd"));
