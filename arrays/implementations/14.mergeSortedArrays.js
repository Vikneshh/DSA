var merge = function (nums1, m, nums2, n) {
  let x = m - 1;
  let y = n - 1;
  for (let i = m + n - 1; i >= 0; i--) {
    if (nums1[x] >= nums2[y] && x >= 0) {
      nums1[i] = nums1[x];
      x--;
    } else {
      if (y >= 0) {
        nums1[i] = nums2[y];
        y--;
      }
    }
  }
  return nums1;
};

const nums1 = [1, 2, 3, 0, 0, 0];
const nums2 = [2, 5, 6];
let m = 3,
  n = 3;
console.log(merge(nums1, m, nums2, n));
