//LeetCode - 485. Max Consecutive Ones

// My submission
function findMaxConsecutiveOnes(nums) {
  let maxCount = 0;
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] == 1) {
      count++;
    } else {
      count > maxCount ? (maxCount = count) : (maxCount = maxCount);
      count = 0;
    }
  }
  return maxCount > count ? maxCount : count;
}

// Akshay Submission

function findMaxConsecutiveOne(nums) {
  let maxCount = 0;
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] == 1) {
      count++;
    } else {
      maxCount = Math.max(count, maxCount);
      count = 0;
    }
  }
  return Math.max(count, maxCount);
}

let nums = [1, 1, 0, 1, 1, 1];

console.log(findMaxConsecutiveOnes(nums));
