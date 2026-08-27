function reverseString(arr) {
  if (arr.length < 2) return arr;
  for (let i = 0; i < Math.floor(arr.length / 2); i++) {
    let temp = arr[i];
    arr[i] = arr[arr.length - i - 1];
    arr[arr.length - i - 1] = temp;
  }
  return arr;
}

// let arr=["h","e","l","l","o"]
const arr = ["v", "i", "k", "n", "e", "s", "h", "h"];
console.log(reverseString(arr));
