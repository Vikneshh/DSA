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

## singleNumber

### My approach

Hash table is a just a js object.Look more about methods because you got confused about arrays,objects and strings methods.
Your solution creates a hashMap which contains (n/2)-1 of pairs roughly.If 1000 you could have 499 pairs so it is roughly mentioned as O(n) space complexity.

### Akshay approach

But akshay had a great idea of solving this without a hashmap which i thought as impossible to solve this problem without an extra space.I was wrong ,he came up with a mind boggling solution of Bitwise XOR.Look more about in code.Bitwise XOR is if elements are same it returns 0 and if different then it returns 1.

Whenever you want to eliminate duplicates use XOR(^)

## findDegreeOfVertex

Took more time than expected, it is a straightforward question but you had trouble with accessing the nested elements so practice more of it.

## partitionArrayWithPivot

Took me time to find the correct way of resolving the problem.Doesnt came out instinctively on initialising arrays and pushing to it.

## 3668. Restore Finishing Order

Originally you submitted

```
var recoverOrder = function(order, friends) {
    const result= order.filter(num=>friends.includes(num));
    return result
};
```

It is O(m\*n) time complexity but gpt suggested the below code which is O(n)

```
var recoverOrder = function(order, friends) {
    const friendsSet=new Set(friends)
    const result= order.filter(num=>friendsSet.has(num));
    return result
};
```

The main difference is includes() check every element which results in extra looping while .has() is hash based lookup which has constant time complexity.

## 3925. Concatenate Array With Reverse

Originally we did,

```
let newArr = [...nums]
    for (let i = nums.length - 1; i >= 0; i--) {
        newArr.push(nums[i])
    }
```

but users submitted something like this below and it has better complexity comparatively.

```
var concatWithReverse = function(nums) {
    let reversedArr  = nums.toReversed()
    return  [...nums, ...reversedArr]
};
```

## 3701. Compute Alternating Sum

If array length less than 2 we returned arr which is wrong,we should return number so i wrapped the array in Number datatype.

## 3190. Find Minimum Operations to Make All Elements Divisible by Three

Easy stuff but you got the brackets wrong so it took more time than expected.

## ValidPalindrome

You solved it by own but you dont know the regex expression so remember it and go through it when you get time.

## 1512

I have solved the problems using O(n\*n) because i cant think of any better solution other than that but leetcode discussion says there is a better solution with time complexity of O(n).Let's see it.

## digitFrequencyStore

I came up with the worst solution and that too by referring a lot on how to access properties objects etc in google.I got a accepted by beating 5%.
Now lets look at other people code, when i saw it i was flabbergasted by someone who came up with a easy solution which we do in reversing an array.

## rectangleOverlap

Referred google on how to find the intersection between two rectangles with the coordinates and it gave this formula so i wrote the code.

```
Intersection Width (w) = max(0, min(x₂, x₄) - max(x₁, x₃))
Intersection Height (h) = max(0, min(y₂, y₄) - max(y₁, y₃))
Area Of Intersection = w × h
```

If either w or h calculates to zero or negative, the rectangles do not overlap, and the intersection area is 0 because to find intersection we just multiply the intersection width and intersection height of the rectangle.

## twoFarthestHouses

You have solved this starightforward questions and submitted the solution but there comes the new test case with false output([arr2]) and after you checked you didnt account from the right side of the array.So you made another loop to iterate through the last and got the answer

So when you gone through other people solutions you understood there is no need for two loops although the basic approach is iterate through both sides of the array.You have no idea of how to solve it right look at the code.\

## stringsCanBeEqual

I have solved the problem after some tries but I have pasted a solution from other person who got the solution as an straightforward approach in an easy way.Look into his thinking behaviour.

By his solution I understood one thing, the question is to check if they are equal not make them equal.

## rotateStrings

Straightforward question but not able to come up with a solution although with methods.Get to know about the slice method.Only one thing we do is take the remaining elements then the first element and then merge them until loop ends and all other things are just handling edge cases which even a child can do but you cant.
Extras Solved in Leetcode:

## separateDigits

It took me more time than expected and somebody solved the problem so easily and i have integrated that solution too.It shows good thinking behaviour of others.

**Note:** When we say O(N), we need to clearly define what N represents.
For your separateDigits problem, if N means number of elements in nums, then there's a subtle issue: numbers can have different numbers of digits.
Example:
nums = [1, 222222222222]
There are only N = 2 elements, but you process 13 digits.
So strictly speaking, complexity depends on the total number of digits, not merely nums.length.

## reverseDegreeOfString

Although i solved this straightforward prob easily some other guy came with a crazy idea of solving this without inbuilt function to get the charcode and i have added that.

## minimumCommonValue

I have solved the problem with hashmap object which consumes O(n) space and time complexity but a other guy solution came up with O(n) space complexity and O(1) time complexity which I though was not possible and I have added that in the code as well.

The only word which makes his two pointer approach work is the **non-decreasing order** which the question has.This approach wouldnt work in decreasing or in random order.But though at the end of the day he gave the perfect solution for the given problem.

## 31.leftRightDifference

It looks like i complicated it too much and came up with a brute force approach but this guy had a awesome solution in which he calculated the total value in a loop .then in other loop he just subtract the i'th value with total and give the answer of left and right and then he added that element to the left value.
Such a good approach and im sure it comes with practice and he did well.

## countingBits

This is not an optimized solution becuase TC - 0(NLOGN) , SC - O(NLOGN);

We have to search for other solution and come up with an optimized solution

No: [1929,3512,3668,3925,3701,1920,2161,3190,2011,509,1512,3783,2833,1401,3870,3736,3300,3467,1470,1431,3731,1748,3005,1704,2206,1684,2894,2469,3516]

