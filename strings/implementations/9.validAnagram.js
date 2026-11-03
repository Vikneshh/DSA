// LeetCode - 242. Valid Anagram

function isAnagram(s, t) {
  return s.split("").sort().join("") === t.split("").sort().join("");
}
