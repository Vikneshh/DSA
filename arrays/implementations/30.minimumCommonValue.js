// 2540. Minimum Common Value

// My Solution
function getCommon(nums1, nums2) {
  let integerCount = {};
  for (const num of nums1) {
    integerCount[num] = (integerCount[num] || 0) + 1;
  }
  for (const num of nums2) {
    if (integerCount[num]) {
      return num;
    }
    integerCount[num] = integerCount[num] + 1;
  }
  return -1;
}

// Other Guy solution

var getCommon = function (nums1, nums2) {
  let i = (j = 0);
  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] === nums2[j]) {
      return nums1[i];
    } else if (nums1[i] < nums2[j]) {
      i++;
    } else {
      j++;
    }
  }
  return -1;
};
let nums1 = [1, 2, 3, 6];
let nums2 = [2, 3, 4, 5];
console.log(getCommon(nums1, nums2));
