function maxOperations(nums, k) {
  const hash = {};
  let result = 0;

  for (const num of nums) {
    const sum = k - num;
    if (hash[sum]) {
      hash[sum]--;
      result++;
    } else hash[num] = (hash[num] || 0) + 1;
  }

  return result;
}
console.log(maxOperations([1, 2, 3, 4], 5));
console.log(maxOperations([3, 1, 3, 4, 3], 6));
