// LeetCode -  49. Group Anagrams

function groupAnagrams(strs) {
  let map = {};
  for (let i = 0; i < strs.length; i++) {
    let reArranged = strs[i].split("").sort().join("");
    if (!map[reArranged]) {
      map[reArranged] = [strs[i]];
    } else {
      map[reArranged].push(strs[i]);
    }
  }
  return Object.values(map);
}

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];

console.log(groupAnagrams(strs));
