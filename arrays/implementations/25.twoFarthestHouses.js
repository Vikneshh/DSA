// LeetCode - 2078. Two Furthest Houses With Different Colors

// My solution

function maxDistance(colors) {
  let x = 0;
  let farthest = 1;
  for (let i = 1; i < colors.length; i++) {
    if (colors[i] !== colors[x]) {
      farthest = i;
    }
  }
  let y = colors.length - 1;
  let largest = colors.length - 2;
  for (let i = colors.length - 2; i >= 0; i--) {
    if (colors[i] !== colors[y]) {
      largest = i;
    }
  }
  return Math.max(Math.abs(x - farthest), Math.abs(y - largest));
}

// Other people Code

var maxDistance = function (colors) {
  const n = colors.length;
  let maxDist = 0;

  for (let i = 0; i < n; i++) {
    // Distance from the first house to the current house
    if (colors[i] !== colors[0]) {
      maxDist = Math.max(maxDist, i);
    }
    // Distance from the current house to the last house
    if (colors[i] !== colors[n - 1]) {
      maxDist = Math.max(maxDist, n - 1 - i);
    }
  }
};

let arr1 = [1, 1, 1, 6, 1, 1, 1];
let arr2 = [4, 4, 4, 11, 4, 4, 11, 4, 4, 4, 4, 4];

console.log(maxDistance(arr1));
