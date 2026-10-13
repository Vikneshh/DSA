// LeetCode - 58. Length of Last Word

// My Solution With Methods
function lengthOfLastWord(s) {
  let splitted = s.trim("").split(" ");
  let lastWord = splitted[splitted.length - 1];
  return lastWord.length;
}

// My Solution Without Methods

function lengthOfLastWord(s) {
  let count = 0;
  let wordEncountered = false;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] == " ") {
      count += 0;
      if (wordEncountered) break;
    } else {
      count += 1;
      wordEncountered = true;
    }
  }
  return count;
}

let s = "   fly me   to   the moon  ";
console.log(lengthOfLastWord(s));
