// This is same as palindrome question but we are gonna select a leetcode question for this beacuse those have some constraints which is new to us.

// Reverse Integer
// Medium
// Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.

// Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

// Input: x = 123
// Output: 321

// Input: x = -123
// Output: -321

// Constraints:

// -231 <= x <= 231 - 1

function reverseInteger(x) {
  let xCopy = x;
  let limit=Math.pow(2,31) //from constraint
  if(xCopy<-limit || xCopy>limit-1) return 0
  let reverse = 0;
  let absoluteX = Math.abs(x);
  while (absoluteX > 0) {
    let remainder = absoluteX % 10;
    reverse = reverse * 10 + remainder;
    absoluteX = Math.floor(absoluteX / 10);
  }
  return xCopy < 0 ? -reverse : reverse;
}

console.log(reverseInteger(123));
