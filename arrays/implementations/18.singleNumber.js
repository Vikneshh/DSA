//LeetCode - 136. Single Number

// My approach
function singleNumber(nums) {
  let countOfNumber = {};
  for (const num of nums) {
    if (countOfNumber[num]) {
      countOfNumber[num] += 1;
    } else {
      countOfNumber[num] = 1;
    }
  }
  return Object.keys(countOfNumber).find((val) => countOfNumber[val] === 1);
}

// Akshay Approach
function singleNum(nums) {
  let xor = 0;
  for (const num of nums) {
    xor = xor ^ num;
  }
  return xor;
}
let nums = [2, 2, 3, 1, 3];
console.log(singleNum(nums));
