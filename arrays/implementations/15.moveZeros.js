// LeetCode - 283. Move Zeroes

function moveZeros(nums) {
  if (nums.length < 2) return nums;
  let x = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[x] = nums[i];
      x++;
    }
  }
  return nums.fill(0, x);
}

let nums = [0, 1, 0, 3, 12];
console.log(moveZeros(nums));
