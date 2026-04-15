function duplicateZeros(arr) {
  let no_of_zeros = 0;
  const arr_len = arr.length;

  // Count zeros
  for (const a of arr) if (a == 0) no_of_zeros++;

  // Assume adding zeros count to existing arr
  let j = arr_len + no_of_zeros - 1;
  let i = arr_len - 1;
  while (i >= 0) {
    if (j < arr_len) arr[j] = arr[i];
    j--;
    if (arr[i] == 0) {
      if (j < arr_len) arr[j] = 0;
      j--;
    }
    i--;
  }
  return arr;
}

console.log(duplicateZeros([1, 0, 2, 3, 0, 4, 5, 0]));
