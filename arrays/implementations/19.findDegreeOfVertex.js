// LeetCode -  3898. Find the Degree of Each Vertex

function findDegrees(matrix) {
  let ans = [];
  for (let i = 0; i < matrix.length; i++) {
    let sum = 0;
    for (let j = 0; j < matrix[i].length; j++) {
      sum += matrix[i][j];
    }
    ans.push(sum);
  }
  return ans;
}

let matrix = [
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 0],
];
console.log(findDegrees(matrix));
