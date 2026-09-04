// LeetCode - 125. Valid Palindrome

function validPalindrome(str) {
  let individualArray = str.toLowerCase().split("");
  let newArr = individualArray.filter((s) => /^[A-Za-z0-9]$/.test(s));
  return newArr.join("") === newArr.reverse().join("");
}

//Another submitter approach
var isPalindrome = function (s) {
  let str = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversed = str.split("").reverse().join("");

  return str === reversed;
};

let s = "0P";
console.log(validPalindrome(s));
