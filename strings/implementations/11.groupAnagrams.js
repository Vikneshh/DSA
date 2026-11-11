// LeetCode -  49. Group Anagrams

// Less Optimized Approach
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

// Well Optimized Approach

var groupAnagrams = function (strs) {
  let map = {};
  for (let i = 0; i < strs.length; i++) {
    let frequencyArray = Array(26).fill(0);
    for (let j = 0; j < strs[i].length; j++) {
      let index = strs[i][j].charCodeAt() - "a".charCodeAt();
      frequencyArray[index] += 1;
    }
    let finalKey = "";
    for (let k = 0; k < 26; k++) {
      finalKey += "#" + frequencyArray[k];
    }

    if (!map[finalKey]) {
      map[finalKey] = [strs[i]];
    } else {
      map[finalKey].push(strs[i]);
    }
  }
  return Object.values(map);
};

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];

console.log(groupAnagrams(strs));
