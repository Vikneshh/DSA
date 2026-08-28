function maxProfit(arr) {
  let smallestPrice = arr[0];
  let diff = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] - smallestPrice > diff) {
      diff = arr[i] - smallestPrice;
    }
    if (arr[i] < smallestPrice) {
      smallestPrice = arr[i];
    }
  }
  return diff;
}

let arr = [7, 1, 5, 3, 6, 4];
// let arr = [7, 6, 4, 3, 1];
console.log(maxProfit(arr));
