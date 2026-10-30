// LeetCode -1903. Largest Odd Number in String

// My Solution but wont pass
function largestOddNumber(num) {
  while (num > 0) {
    if (num % 2 != 0) {
      return String(num);
    }
    num = Math.floor(num / 10);
  }
  return "";
}

// Akshay Solution

var largestOddNumber = function (num) {
  let n = num.length - 1;
  while (n >= 0) {
    if (Number(num[n]) % 2 != 0) {
      return num.substring(0, n + 1);
    }
    n--;
  }
  return "";
};
