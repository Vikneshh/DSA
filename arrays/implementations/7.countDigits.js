function countDigits(num) {
  let count = 0;
  if (num >= 0 && num < 10) return 1;
  else {
    let absoluteNum = Math.abs(num);
    while (absoluteNum > 0) {
      absoluteNum = Math.floor(absoluteNum / 10);
      count += 1;
    }
  }
  return count;
}

console.log(countDigits(-10));
