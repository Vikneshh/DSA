// LeetCode - 2839. Check if Strings Can be Made Equal With Operations I

// My Solution
function canBeEqual(s1, s2) {
  if (s1 === s2) return true;
  s1 = s1.split("");
  s2 = s2.split("");
  if (s1[0] != s2[0]) {
    let temp1 = s1[0];
    s1[0] = s1[2];
    s1[2] = temp1;
    if (s1.join("") === s2.join("")) return true;
  }

  let temp2 = s1[1];
  s1[1] = s1[3];
  s1[3] = temp2;
  return s1.join("") === s2.join("") ? true : false;
}

// Other People Solution
var canBeEqual = function (s1, s2) {
  const a =
    (s1[0] === s2[0] && s1[2] === s2[2]) ||
    (s1[0] === s2[2] && s1[2] === s2[0]);
  const b =
    (s1[1] === s2[1] && s1[3] === s2[3]) ||
    (s1[1] === s2[3] && s1[3] === s2[1]);

  return a && b;
};

let s1 = "abcd";
let s2 = "dacb";
console.log(canBeEqual(s1, s2));
