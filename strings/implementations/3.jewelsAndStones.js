// LeetCode - 771. Jewels and Stones

function numJewelsInStones(jewels, stones) {
  let jSet = new Set(jewels);
  let count = 0;
  for (let c of stones) {
    if (jSet.has(c)) count++;
  }
  return count;
}

let jewels = "aA";
let stones = "aAAbbbb";
console.log(numJewelsInStones(jewels, stones));
