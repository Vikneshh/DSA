// LeetCode - 338. Counting Bits

// My Solution
var countBits = function (n) {
  let result = "";
  let resultArray = [];
  for (let i = 1; i <= n; i++) {
    num = i;
    while (num > 0) {
      let remainder = num % 2;
      result = remainder + result;
      num = Math.floor(num / 2);
    }
    result = "#" + result;
  }
  let count = 0;
  resultArray.push(0);
  for (let i = result.length - 1; i >= 0; i--) {
    if (result[i] == "1") {
      count++;
    }
    if (result[i] == "#") {
      resultArray.push(count);
      count = 0;
    }
  }
  return resultArray;
};

let n = 5;
console.log(n);
