// My approach(Two pointers)

function palindromeNum(num) {
  if (num < 0) return "Not a Palindrome";
  if (num > 0 && num < 10) return "We neeed alteast two numbers";
  let makeArr = Array.from(String(num));
  let x = 0;
  let y = makeArr.length - 1;
  for (let i = 0; i < Math.ceil(makeArr.length / 2); i++) {
    if (makeArr[x] == makeArr[y]) {
      x++;
      y--;
    } else {
      return "Not a palindrome";
    }
  }
  return "palindrome";
}

console.log(palindromeNum(123454321));

// Akshay Approach

function isPalindrome(num) {
  let numCopy = num;
  if (num < 0) return "Not a Palindrome";
  if (num >= 0 && num < 10) return "We need atleast two digits";
  let reverse = 0;
  while (num > 0) {
    let remainder = num % 10;
    reverse = reverse * 10 + remainder;
    num = Math.floor(num / 10);
  }
  return reverse === numCopy;
}

console.log(isPalindrome(123454321));
