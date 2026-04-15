function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const counter = {};

  for (const c1 of s) {
    counter[c1] = (counter[c1] || 0) + 1;
  }

  for (const c2 of t) {
    if (counter[c2] && counter[c2] > 0) counter[c2]--;
    else return false;
  }

  return true;
}

console.log(isAnagram("anagram", "nagaram"));
