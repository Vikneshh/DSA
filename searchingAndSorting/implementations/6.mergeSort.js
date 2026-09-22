// LeetCode - 912. Sort an Array
function sortArray(nums) {
  if (nums.length < 2) return nums;
  let mid = Math.ceil(nums.length / 2);
  let left = sortArray(nums.slice(0, mid));
  let right = sortArray(nums.slice(mid));
  return mergeSort(left, right);
}

function mergeSort(left, right) {
  let newArr = [];
  let x = 0;
  let y = 0;
  while (x < left.length && y < right.length) {
    if (left[x] < right[y]) {
      newArr.push(left[x]);
      x++;
    } else {
      newArr.push(right[y]);
      y++;
    }
  }
  return [...newArr, ...left.slice(x), ...right.slice(y)];
}

let nums = [5, 1, 1, 2, 0, 0];
console.log(sortArray(nums));
