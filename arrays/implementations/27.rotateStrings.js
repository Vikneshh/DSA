// LeetCode - 796. Rotate String

function rotateString(s, goal) {
  if (s == goal) return true;
  if (s.length < 2 && s != goal) return false;
  for (let i = 0; i < s.length - 1; i++) {
    s = s.slice(1) + s.slice(0, 1);
    if (s == goal) return true;
  }
  return s === goal ? true : false;
}
let s = "abcde";
let goal = "cdeab";

console.log(rotateString(s, goal));
