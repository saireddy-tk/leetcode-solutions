function removeElement(nums, val) {
  let left = 0;
  let right = nums.length - 1;
  let count = 0;

  while (left <= right) {
    if (nums[left] === val) {
      while (right >= left && nums[right] === val) right--;
      if (right < left) break;
      [nums[left], nums[right]] = [nums[right], nums[left]];
      right--;
    }
    left++;
    count++;
  }
  return count;
}

console.log(removeElement([3, 2, 2, 3], 3));
console.log(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2));
console.log(removeElement([2], 3));
