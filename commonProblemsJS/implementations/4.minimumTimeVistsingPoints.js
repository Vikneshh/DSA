// LeetCode - 1266. Minimum Time Visiting All Points

var minTimeToVisitAllPoints = function (points) {
  // Chebyshev distance
  // dx = Math.abs(x2 - x1)
  // dy = Math.abs(y2 - y1)
  // let final = Math.max(dx, dy)
  let result = 0;
  for (let i = 1; i < points.length; i++) {
    let x = Math.abs(points[i][0] - points[i - 1][0]);
    let y = Math.abs(points[i][1] - points[i - 1][1]);
    result += Math.max(x, y);
  }
  return result;
};

let points = [
  [1, 1],
  [3, 4],
  [-1, 0],
];

console.log(minTimeToVisitAllPoints(points));
