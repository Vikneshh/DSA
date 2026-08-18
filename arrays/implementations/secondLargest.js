let arr = [4, 4];

function findSecondLargest(arr) {
  if (arr.length < 2) return null;
  let largest = -Infinity;
  let secondLargest = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] != largest) {
      secondLargest = arr[i];
    }
  }
  return secondLargest == -Infinity ? null : secondLargest;
  // The last line is for arr of 2 values with same number Ex:[3,3]
}

const result = findSecondLargest(arr);
console.log(result);
