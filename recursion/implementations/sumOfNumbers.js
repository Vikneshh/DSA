function sumOfNumbers(num) {
  if (num === 0) return 0;
  return num + sumOfNumbers(num - 1);
}
console.log(sumOfNumbers(8));
