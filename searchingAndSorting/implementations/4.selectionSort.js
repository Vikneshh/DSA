// My solution

function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let smallest = arr[i];
    for (let j = i; j < arr.length; j++) {
      if (arr[j] < smallest) {
        smallest = arr[j];
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}
let arr = [74, 2, 99, 12, -74, 0];
// console.log(selectionSort(arr));

// Akshay solution

function ss() {
  for (let i = 0; i < nums.length-1; i++) {
    let small = i;
    for (let j = i; j < nums.length; j++) {
      if (arr[j] < arr[small]) {
        small = j;
      }
        if (i != small) {
          let temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;
        }
    }
  }
}
let nums = [73.48, 4, 7, 2, 7, 9, 43, 24, 8, 78, 78];
console.log(selectionSort(nums));
