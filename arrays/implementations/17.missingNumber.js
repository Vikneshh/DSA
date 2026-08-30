// LeetCode - 268. Missing Number

function missingNumber(nums) {
  let n = nums.length;
  let sum = (n * (n + 1)) / 2;
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    count += nums[i];
  }
  return sum - count;
}

let nums = [3, 0, 1];
console.log(missingNumber(nums));
