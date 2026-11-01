// LeetCode - 14. Longest Common Prefix
function longestCommonPrefix(strs) {
  let x = 0;
  while (x < strs[0].length) {
    let compareChar = strs[0][x];
    for (let i = 1; i < strs.length; i++) {
      if (compareChar != strs[i][x] || strs[i].length == x) {
        return strs[0].substring(0, x);
      }
    }
    x++;
  }
  return strs[0];
}

let strs = ["flower", "flow", "flight"];
// strs = ["dog","racecar","car"]
console.log(longestCommonPrefix(strs));
