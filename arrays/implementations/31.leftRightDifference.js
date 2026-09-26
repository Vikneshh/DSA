//LeetCode -2574. Left and Right Sum Differences

// My Solution
function leftRightDifference(nums) {
  if (nums.length < 2) return [0];
  function leftSum(i) {
    let sumOfLeft = 0;
    for (let j = i - 1; j >= 0; j--) {
      sumOfLeft += nums[j];
    }
    return sumOfLeft;
  }
  function rightSum(i) {
    let rightSum = 0;
    for (let j = i + 1; j < nums.length; j++) {
      rightSum += nums[j];
    }
    return rightSum;
  }
  let answer = [];
  for (let i = 0; i < nums.length; i++) {
    answer.push(Math.abs(leftSum(i) - rightSum(i)));
  }
  return answer;
}

// Other Guy Solution

var leftRightDifference = function (nums) {
  let result = [];
  let leftSum = 0;
  let rightSum = 0;
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  for (let i = 0; i < nums.length; i++) {
    rightSum = total - leftSum - nums[i];
    result[i] = Math.abs(leftSum - rightSum);
    leftSum += nums[i];
  }
  return result;
};
let nums = [10, 4, 8, 3];
//  let  nums = [1];

console.log(leftRightDifference(nums));
