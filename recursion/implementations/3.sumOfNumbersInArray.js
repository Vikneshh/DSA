function sumOfNumbersInArray(n) {
  if (n == 0) return arr[0];
  return n + sumOfNumbersInArray(n - 1);
}
let arr = [5, 2, 3, 4, 1];
console.log(sumOfNumbersInArray(arr.length - 1));
