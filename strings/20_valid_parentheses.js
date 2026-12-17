function isValid(s) {
  const hash = { "(": ")", "{": "}", "[": "]" };
  const stack = [];

  for (const ele of s) {
    if (ele in hash) stack.push(hash[ele]);
    else if (stack.at(-1) === ele) stack.pop();
    else return false;
  }
  return stack.length === 0;
}

console.log(isValid("()"));
