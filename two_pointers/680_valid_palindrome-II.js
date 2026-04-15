function validPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  function helper(s, left, right) {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  }
  while (left < right) {
    if (s[left] !== s[right])
      return helper(s, left + 1, right) || helper(s, left, right - 1);
    left++;
    right--;
  }
  return true;
}

console.log(validPalindrome("aba"));
console.log(validPalindrome("abca"));
console.log(validPalindrome("abc"));
console.log(validPalindrome("deeee"));
