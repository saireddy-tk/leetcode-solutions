function removeDuplicates(nums) {
  let slow = 1;
  let fast = 1;
  let count = 1;

  while (fast < nums.length) {
    if (nums[fast] === nums[fast - 1]) {
      count++;
    } else {
      count = 1;
    }
    if (count <= 2) {
      nums[slow] = nums[fast];
      slow++;
    }
    fast++;
  }
  return nums;
}

console.log(removeDuplicates([1, 1, 1, 2, 2, 3]));
console.log(removeDuplicates([0, 0, 1, 1, 1, 1, 2, 3, 3]));
