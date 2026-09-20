// LeetCode - 3498. Reverse Degree of a String

// My Solution
function reverseDegree(s) {
  let sum = 0;
  for (let i = 0; i < s.length; i++) {
    let charCode = s[i].charCodeAt();
    let reverseValue = 27 - (charCode - 96);
    sum += reverseValue * (i + 1);
  }
  return sum;
}

// Other guy Solution

var reverseDegree = function (s) {
  let reversedAlphabet = "abcdefghijklmnopqrstuvwxyz".split("").reverse();
  let result = 0;
  for (let i = 0; i < s.length; i++) {
    result += (reversedAlphabet.indexOf(s[i]) + 1) * (i + 1);
  }
  return result;
};

let s = "abc";
console.log(reverseDegree(s));
