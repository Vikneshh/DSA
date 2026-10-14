// LeetCode - 1021. Remove Outermost Parentheses

function removeOuterParentheses(s) {
  let newStr = "";
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    let depthBefore = depth;
    depth = s[i] === "(" ? depth + 1 : depth - 1;
    let depthAfter = depth;
    if (depthBefore != 0 && depthAfter != 0) {
      newStr += s[i];
    }
  }
  return newStr;
}
let s = "(()())(())";
console.log(removeOuterParentheses(s));
