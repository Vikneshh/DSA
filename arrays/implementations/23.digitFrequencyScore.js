// Leetcode - 3945. Digit Frequency Score

// My solution

var digitFrequencyScore = function (n) {
  let obj = {};
  let nums = Array.from(String(n), Number);
  nums.forEach((num) => {
    if (!obj[num]) {
      obj[num] = 1;
    } else {
      obj[num] += 1;
    }
  });
  let ObjKeys = Object.keys(obj);
  let result = 0;
  for (let i = 0; i < ObjKeys.length; i++) {
    let keys = ObjKeys[i];
    let numberKey = Number(keys);
    let values = obj[keys];
    result = result + numberKey * values;
  }
  return result;
};

// Did by a person with brains

var digitFrequencyScore = function (n) {
  let sum = 0;
  while (n > 0) {
    let remainder = n % 10;
    n = Math.floor(n / 10);
    sum = sum + remainder;
  }
  return sum;
};

let n = 101;

console.log(digitFrequencyScore(n));
