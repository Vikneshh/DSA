// LeetCode - 1323. Maximum 69 Number
var maximum69Number = function (num) {
  let str = num.toString();
  let newString = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] == "6") {
      newString += "9";
      return Number(newString + str.slice(i + 1));
    } else {
      newString += str[i];
    }
  }
  return Number(newString);
};

let num = 9669;

console.log(maximum69Number(num));
