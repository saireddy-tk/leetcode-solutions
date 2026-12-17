function lengthOfLongestSubstring(s) {
  let set = new Set();

  let left = 0;
  let max = 0;

  for (let right = 0; right < s.length; right++) {
    const ele = s[right];
    while (set.has(ele)) {
      set.delete(s[left]);
      left++;
    }
    set.add(ele);
    max = Math.max(max, right - left + 1);
  }
  return max;
}
console.log(lengthOfLongestSubstring("abcabcbb"));
console.log(lengthOfLongestSubstring("bbbb"));
console.log(lengthOfLongestSubstring("pwwkew"));
