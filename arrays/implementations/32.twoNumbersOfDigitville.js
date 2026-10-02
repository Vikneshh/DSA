// LeetCode - 3289. The Two Sneaky Numbers of Digitville

// My Solution
function getSneakyNumbers(nums) {
  let obj = {};
  for (let i = 0; i < nums.length; i++) {
    obj[nums[i]] = (obj[nums[i]] || 0) + 1;
  }
  return Object.keys(obj)
    .filter((key) => obj[key] == 2)
    .map(Number);
}

// Others solution

var getSneakyNumbers = function (nums) {
  var set = new Set(),
    res = [];
  nums.forEach((n) => {
    if (set.has(n)) res.push(n);
    else set.add(n);
  });

  return res;
};

let nums = [0, 1, 1, 0];

console.log(getSneakyNumbers(nums));
