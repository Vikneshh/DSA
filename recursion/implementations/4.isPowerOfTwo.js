// LeetCode - 231. Power of Two

// My approach
function isPowerOfTwo(n) {
  return Number.isInteger(Math.log2(n)) ? true : false;
}

console.log(isPowerOfTwo(3));

// Aksay Approach

function isPower(n) {
  if (n == 1) return true;
  if (n < 1 || n % 2 != 0) return false;
  return isPower(n / 2);
}
console.log(isPower(1));
