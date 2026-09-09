// My solution
function bubbleSort(arr) {
  let numOfElements = arr.length;
  while (numOfElements > 0) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i + 1] < arr[i]) {
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
      }
    }
    numOfElements--;
  }
  return arr;
}

let arr = [5, 2, 4, 1];
// console.log(bubbleSort(arr));

// Akshay Solution

function bubbleSorting(nums) {
  for (let i = 0; i < nums.length - 1; i++) {
    let isSwapped = false;
    for (let j = 0; j < nums.length - i - 1; j++) {
      if (nums[j + 1] < nums[j]) {
        let temp = nums[j];
        nums[j] = nums[j + 1];
        nums[j + 1] = temp;
        isSwapped = true;
      }
    }
    if (!isSwapped) break; //If none of the elements is swapped in a pass then break the loop because that means the array is sorted.
  }
  return nums;
}

let nums = [5, 2, 4, 1];
console.log(bubbleSorting(nums));
