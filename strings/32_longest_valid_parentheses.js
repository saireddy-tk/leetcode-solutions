function longestValidParentheses(s) {
  let left = 0;
  let right = 0;
  let max = 0;

  // we'll check if right is greater we make left and right = 0
  for (const ele of s) {
    if (ele === "(") left++;
    else right++;

    if (left === right) max = Math.max(max, left * 2);
    if (right > left) left = right = 0;
  }

  left = right = 0;

  // we'll check if left is greater we make left and right = 0
  for (let i = s.length - 1; i >= 0; i--) {
    const ele = s[i];
    if (ele === "(") left++;
    else right++;

    if (left === right) max = Math.max(max, left * 2);
    if (left > right) left = right = 0;
  }

  return max;
}

console.log(longestValidParentheses(")()())"));
console.log(longestValidParentheses("(()"));
console.log(longestValidParentheses("()(()"));
