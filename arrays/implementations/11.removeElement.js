function removeDup(arr, val) {
  let x = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== val) {
      arr[x] = arr[i];
      x++;
    }
  }
  return x;
}
// let arr = [0,1,2,2,3,0,4,2];
let arr = [3, 2, 2, 3];
console.log(removeDup(arr, 2));
