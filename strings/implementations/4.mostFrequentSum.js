// LeetCode - 3541. Find Most Frequent Vowel and Consonant

function maxFreqSum(s) {
  if (s.length == 1) return 1;
  let resultObj = {};
  for (let i = 0; i < s.length; i++) {
    resultObj[s[i]] = (resultObj[s[i]] || 0) + 1;
  }
  let vowels = "aeiou";
  let objectKeys = Object.keys(resultObj);
  let maxVowel = 0;
  let maxConsonants = 0;
  for (let i = 0; i < objectKeys.length; i++) {
    if (vowels.includes(objectKeys[i]) && resultObj[objectKeys[i]] > maxVowel) {
      maxVowel = resultObj[objectKeys[i]];
    } else if (
      !vowels.includes(objectKeys[i]) &&
      resultObj[objectKeys[i]] > maxConsonants
    ) {
      maxConsonants = resultObj[objectKeys[i]];
    }
  }
  return maxVowel + maxConsonants;
}

let s = "successes";
console.log(maxFreqSum(s));
