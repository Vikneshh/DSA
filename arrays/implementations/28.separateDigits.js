// LeetCode -  2553. Separate the Digits in an Array

// My solution
function separateDigits(nums) {
  let answer = [];
  for (let i = 0; i < nums.length; i++) {
    let stringify = String(nums[i]).split("").map(Number);
    answer.push(...stringify);
  }
  return answer;
}

// Other people solution
var separateDigits = function (nums) {
  // nums = [13,25,83,77]
  i = nums.join("");
  // i = 13258377
  j = i.split("");
  // j = ['1','3','2','5','8','3','7','7']
  k = j.map(Number);
  return k;
};

let nums = [13, 25, 77, 44];
console.log(separateDigits(nums));
