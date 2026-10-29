// LeetCode - 125. Valid Palindrome

// Akshay Solution
var isPalindrome = function (s) {
  let x = 0;
  let y = s.length - 1;
  while (x < y) {
    if (!s[x].toLowerCase().match(/[a-z0-9]/i)) {
      ++x;
    } else if (!s[y].toLowerCase().match(/[a-z0-9]/i)) {
      --y;
    } else if (s[x].toLowerCase() == s[y].toLowerCase()) {
      x++;
      y--;
    } else {
      return false;
    }
  }
  return true;
};

// My Solution
function isPalindrome(s) {
  let x = 0;
  let y = s.length - 1;
  while (x < y) {
    if (!s[x].toLowerCase().match(/[a-z0-9]/i)) {
      ++x;
      continue;
    }
    if (!s[y].toLowerCase().match(/[a-z0-9]/i)) {
      --y;
      continue;
    }
    if (s[x].toLowerCase() !== s[y].toLowerCase()) {
      return false;
    } else {
      x++;
      y--;
    }
  }
  return true;
}
let s = "A man, a plan, a canal: Panama";

console.log(isPalindrome(s));
