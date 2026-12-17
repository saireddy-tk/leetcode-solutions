// Two Pointer Approach

function threeSum(nums) {
  if (nums.length < 2) return []; // edge case
  const result = [];
  nums.sort((a, b) => a - b);
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue; // to avoid duplicate results
    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[right] + nums[left];
      if (sum > 0) right--;
      else if (sum < 0) left++;
      else {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++; // if left and left + 1 both are same values skiping iteration, to avoid duplicate results
        while (left < right && nums[right] === nums[right - 1]) right--; // if right and right - 1 both are same values skiping iteration, to avoid duplicate results
        left++;
        right--;
      }
    }
  }
  return result;
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]));
