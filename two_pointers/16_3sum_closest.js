function threeSumClosest(nums, target) {
  nums.sort((a, b) => a - b);

  let max_diff = nums[0] + nums[1] + nums[2];
  const arr_len = nums.length;

  for (let i = 0; i < arr_len - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = arr_len - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (Math.abs(target - sum) < Math.abs(target - max_diff)) max_diff = sum;

      if (sum < target) left++;
      else if (sum > target) right--;
      else return sum;
    }
  }
  return max_diff;
}

console.log(threeSumClosest([-1, 2, 1, -4], 1));
console.log(threeSumClosest([0, 0, 0], 1));
