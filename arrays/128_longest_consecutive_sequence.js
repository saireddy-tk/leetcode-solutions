function longestConsecutive(nums) {
  const set = new Set(nums);
  let max = 0;
  for (const num of set) {
    if (set.has(num - 1)) continue; // If the number is less than the current value, we'll calculate when the smaller number occurs.
    let count = 1;
    while (set.has(num + count)) {
      count++;
    }
    max = Math.max(max, count);
  }
  return max;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log(longestConsecutive([0, 3, 2, 5, 4, 6, 1, 1]));
