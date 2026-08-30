# arrays

## secondLargest

Always update the secondLargest before updating the firstLargest.
Always think about edge cases like what if array contain negatives,empty,less than needed,more than needed etc.

## matrixStar

i is responsible for the number of rows while the j is responsible for number of columns

## mirroredRightAngleTriangle

if you add a space to the star in k loop it became like a beautifully centered triangle

## countDigits

Tried using inbuilt methods

```
let num=-343
console.log((Math.abs(num).toString()).length)
```

## palindromeNum

```
while (num > 0) {
let remainder = num % 10;
reverse = reverse \* 10 + remainder;
num = Math.floor(num / 10);
}
```

Remember how this works

## reverseInteger

The reverseInteger problem is same as palindrome question with few changes:

- They asked us to handle the negative cases too.
- They gave a constraint if the reverse exceeds that value then return \
  Its new and we did it.

## buyAndSellStocks

The mistake you made is first you found the smallest and then found the difference,so basically on the difference you are comparing the same values.(the order of if is wrong in your first iteration)

- Find the difference
- Find the smallest number and update it

## mergeSortedArrays

You spent like 2 hours to solve this and after getting a hint from chatgpt to tranverse from back then you solved it right.The mistake you did is if you iterate from start you will lose elements when replacing them so traversing from the last is the best possible approach out there for this particular problem.

Akshay solved the problem slightly in a different manner, go through it once again too.
Because it is best to not go through the loop while you can still break at the top due to shortage of elements.

## moveZeros

Two pointer basic approach but one thing to note over there is fill method usage because i was stuck how can i position zeros at the last.Firstly you thought we can swap values but in the midway that doesnt seem to work so you gone with two pointers and the only thing which we stuck was how to fill with 0's.

Then you got the right thing,you can use for loop to fill zeros or Array.fill(0,startNum) but both have same complexities and according to gemini fill() method is good bcoz of its optimization mechanism under the hood.

## maxConsecutiveOnes

The big mistake you made is not comparing the maximum value in else statement and return statement but after dry running you found it but it should come intutively.

Akshay used Math.max() to find max value instead of ternary operators which is a good move for code readbility.

## missingNumber

The only thing to remember in this question is:

```
Formula of Sum of all natural numbers which is
n*(n+1)/2
```
