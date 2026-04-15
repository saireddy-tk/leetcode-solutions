function removeDuplicates(nums) {
  let slow = 1;
  let fast = 1;

  while (fast < nums.length) {
    if (nums[fast - 1] !== nums[fast]) {
      nums[slow] = nums[fast];
      slow++;
    }
    fast++;
  }
  return nums;
}

console.log(removeDuplicates([1, 1, 2]));
