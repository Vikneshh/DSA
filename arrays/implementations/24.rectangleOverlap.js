// LeetCode - 836. Rectangle Overlap
function isRectangleOverlap(rec1, rec2) {
  let x1 = rec1[0];
  let y1 = rec1[1];
  let x2 = rec1[2];
  let y2 = rec1[3];
  let x3 = rec2[0];
  let y3 = rec2[1];
  let x4 = rec2[2];
  let y4 = rec2[3];
  const widthOfRectangle = Math.max(0, Math.min(x2, x4) - Math.max(x1, x3));
  const heightOfRectangle = Math.max(0, Math.min(y2, y4) - Math.max(y1, y3));
  return widthOfRectangle <= 0 || heightOfRectangle <= 0 ? false : true;
}
let rec1 = [0, 0, 2, 2];
let rec2 = [1, 1, 3, 3];

console.log(isRectangleOverlap(rec1, rec2));
