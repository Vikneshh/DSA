// LeetCode - 205. Isomorphic Strings

// My Solution

function isIsomorphic(s, t) {
  let letterCount = {};
  let x = 0;
  while (x < s.length) {
    if (!letterCount[s[x]]) {
      letterCount[s[x]] = t[x];
    } else {
      if (letterCount[s[x]] !== t[x]) {
        return false;
      }
    }
    x++;
  }
  let valuesLength = Object.values(letterCount).length;
  let newSet = new Set(Object.values(letterCount)).size;
  if (valuesLength !== newSet) return false;

  return true;
}

// Akshay Solution

var isIsomorphic = function (s, t) {
  let map1 = {};
  let map2 = {};
  for (let i = 0; i < s.length; i++) {
    if (!map1[s[i]] && !map2[t[i]]) {
      map1[s[i]] = t[i];
      map2[t[i]] = s[i];
    } else if (map1[s[i]] !== t[i] || map2[t[i]] !== s[i]) {
      return false;
    }
  }
  return true;
};

let s = "egg";
let t = "add";

console.log(isIsomorphic(s, t));
