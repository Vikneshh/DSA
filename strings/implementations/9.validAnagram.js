// LeetCode - 242. Valid Anagram

// Brute Force 70ms
function isAnagram(s, t) {
  return s.split("").sort().join("") === t.split("").sort().join("");
}

// Akshay Solution 12ms
var isAnagram = function (s, t) {
  let letterCount = {};
  if (s.length != t.length) return false;
  for (let i = 0; i < s.length; i++) {
    letterCount[s[i]] = (letterCount[s[i]] || 0) + 1;
  }
  for (let i = 0; i < t.length; i++) {
    if (letterCount[t[i]]) {
      letterCount[t[i]] -= 1;
    } else {
      return false;
    }
  }
  return true;
};

// Random guy in leetcode with 0ms runtime

var isAnagram = function (s, t) {
  if (s.length !== t.length) return false;
  const arr = new Array(26).fill(0);
  for (i = 0; i < s.length; i++) {
    arr[s.charCodeAt(i) - 97] += 1;
    arr[t.charCodeAt(i) - 97] -= 1;
  }
  for (let n of arr) if (n !== 0) return false;
  return true;
};
