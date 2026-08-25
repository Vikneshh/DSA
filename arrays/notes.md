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

