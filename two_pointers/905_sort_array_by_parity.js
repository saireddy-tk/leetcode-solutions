function sortArrayByParity(nums) {
  let left = 0;
  let right = 0;

  while (right < nums.length) {
    if (nums[right] % 2 === 0) {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
    }
    right++;
  }
  return nums;
}

console.log(sortArrayByParity([3, 1, 2, 4]));
