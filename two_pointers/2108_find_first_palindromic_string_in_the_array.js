function firstPalindrome(words) {
  for (const word of words) {
    let left = 0;
    let right = word.length - 1;
    let isStopped = false;
    while (left < right) {
      if (word[left] !== word[right]) {
        isStopped = true;
        break;
      }
      left++;
      right--;
    }
    if (!isStopped) return word;
  }
  return "";
}

console.log(firstPalindrome(["abc", "car", "ada", "racecar", "cool"]));
