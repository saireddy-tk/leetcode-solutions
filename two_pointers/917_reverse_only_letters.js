function reverseOnlyLetters(s) {
  let left = 0;
  let right = s.length - 1;
  s = s.split("");

  function isLetter(char) {
    const code = char.charCodeAt(0);
    return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
  }

  while (left < right) {
    if (!isLetter(s[left])) left++;
    else if (!isLetter(s[right])) right--;
    else {
      [s[left], s[right]] = [s[right], s[left]];
      left++;
      right--;
    }
  }
  return s.join("");
}

console.log(reverseOnlyLetters("a-bC-dEf-ghIj"));
console.log(reverseOnlyLetters("Test1ng-Leet=code-Q!"));
