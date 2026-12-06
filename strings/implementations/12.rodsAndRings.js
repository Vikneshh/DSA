// LeetCode - 2103. Rings and Rods

var countPoints = function (rings) {
  if (rings.length < 6) return 0;
  let result = new Array(10).fill("");
  for (let i = rings.length - 1; i > 0; i -= 2) {
    let number = rings[i];
    result[number] = result[number] + rings[i - 1];
  }
  let rodCount = 0;
  for (let i = 0; i < 10; i++) {
    if (new Set(result[i]).size === 3) {
      ++rodCount;
    }
  }
  return rodCount;
};

let rings = "B0B6G0R6R0R6G9";

console.log(countPoints(rings));
