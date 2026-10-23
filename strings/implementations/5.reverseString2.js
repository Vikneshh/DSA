// LeetcODE -541. Reverse String II

// My Solution
function reverseStr(s, k) {
  if (s.length < k) {
    return s.split("").reverse().join("");
  }
  let resultArray = [];
  for (let i = 0; i < s.length; i += k) {
    let splitted = s.slice(i, k + i);
    resultArray.push(splitted);
  }
  let finalArray = [];
  for (let i = 0; i < resultArray.length; i++) {
    finalArray.push(
      i % 2 == 0 ? resultArray[i].split("").reverse().join("") : resultArray[i],
    );
  }
  return finalArray.join("");
}

let s = "abcdefg";
let k = 2;

console.log(reverse(s, k));
