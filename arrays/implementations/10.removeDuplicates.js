// My approach

function removeDuplicates(arr) {
  if (arr.length < 2) return arr;
  let x = 0;
  let y = 1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[x] == arr[y]) {
      y++;
    } else {
      arr[x + 1] = arr[y];
      y++;
      x++;
    }
  }
  return x;
}
let arr = [-10, -4, -4, -1, 5, 65, 338, 338];
console.log(removeDuplicates(arr));


// Akshay approach

function removeDup(numsArr){
let x=0;
for (let i = 0; i < numsArr.length; i++) {
if(arr[i]>arr[x]){
  x++;
  arr[x]=arr[i]
}  
}
return x+1
}
let numsArr = [-10, -4, -4, -1, 5, 65, 338, 338];
console.log(removeDup(numsArr));