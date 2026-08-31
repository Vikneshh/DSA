//1672. Richest Customer Wealth
// Another straightforward matrix Problem to get a  grip on it
function maximumWealth(accounts) {
  let maxSum = 0;
  for (let i = 0; i < accounts.length; i++) {
    let totalSum = 0;
    for (let j = 0; j < accounts[i].length; j++) {
      totalSum += accounts[i][j];
    }
    maxSum = Math.max(totalSum, maxSum);
  }
  return maxSum;
}

const accounts = [
  [2, 8, 7],
  [7, 1, 3],
  [1, 9, 5],
];

console.log(maximumWealth(accounts));
