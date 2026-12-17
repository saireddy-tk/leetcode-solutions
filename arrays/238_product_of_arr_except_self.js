function productExceptSelf(nums) {
  const result = [];
  let sum = 1;
  for (let i = 0; i < nums.length; i++) {
    result.push(sum);
    sum *= nums[i];
  }

  sum = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    const val = result[i] * sum;
    result[i] = val === -0 ? 0 : val;
    sum *= nums[i];
  }

  return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));

// [1, 1, 2, 6]
