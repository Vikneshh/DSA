// LeetCode - 1518. Water Bottles

function numWaterBottles(numBottles, numExchange) {
  let initialBottles = numBottles;
  let emptyBottles = 0;
  while (numBottles >= numExchange) {
    emptyBottles = numBottles % numExchange;
    numBottles = Math.floor(numBottles / numExchange);
    initialBottles += numBottles;
    numBottles = numBottles + emptyBottles;
  }
  return initialBottles;
}

// let numBottles = 9, numExchange = 3
let numBottles = 15;
let numExchange = 4;

console.log(numWaterBottles(numBottles, numExchange));
