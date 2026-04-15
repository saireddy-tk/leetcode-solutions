/**
 * @param {string[]} strs
 * @returns {string[][]}
 */
function groupAnagrams(strs) {
  const map = new Map();

  for (const str of strs) {
    const val = [...str].sort().join("");

    if (map.has(val)) map.get(val).push(str);
    else map.set(val, [str]);
  }
  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(groupAnagrams(["ac", "c"]));
