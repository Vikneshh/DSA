## 1.lengthOfLastWord

I have solved it with and without methods.But akshay has solved it with two loops and some big code .Compared to him ,my solution is more readable.

## removeOuterParenthese

Had no idea of solving it and asked claude to give path and after that you figured out yourselves.

Simple: Go through elements and add depth.If before and after depth values are !0 then keep that element.

## jewelsAndStones

You solved optimizely with object but akshay used Set because the question mentioned jewels has non duplicates only so he used set for quick lookup and retrieval and none of the content will be lost bcoz of non duplicates.

The Important thing to note over here is Akshay said this problems TC is O(N) and SC is O(1);

_Note::_ Space complexity here is 1 because the question mentioned only english alphabets in lowerCase and UpperCase will be there.If there are no duplicates in Set then the maximum value it can have is 52(26+26) so it is constant because it can be represented in constant number no matter the size of the input.

Even if the question mentioned there wil be special characters then also it is constant because it can also be counted and doesnt change with inputs.

It is not possible for numbers bcoz numbers are infinite but strings are finite so this is such a mind blowing good thought he gave to us.

## mostFrequentSum

Solved it by myself after an hour but couldnt come up with a optimized solution ,TC - O(M\*N), SC - O(1)

## 5.reverseString2

Solved using brute force method.Lets see how akshay solve this and i can rework this without some inbuilt functions too.

## validPalindrome

We can solve this problem in two ways as akshay teached.Watch the video to know more but here in code we had only one solution.

Solved this using **two pointers** unlike like old approach which uses O(N) Space and Time complexity.

This approach uses O(1) - Space Complexity and O(N) - Time Complexity.

## largestOddNumber

My solution wont pass for big integers because we loss precision for bigints.

But akshay solution is actually a good idea and that will pass.

## longestCommonPrefix

No idea of solving this problem. Saw akshay video and solved it.

Whats more interesting is that it has a TC - 0(N) , SC-O(1) although we run nested loop. bcoz acc to code we go to every element only once although if we use two loops.

## validAnagram

### Brute Force Approach

Initially i thought of solving this with hash map and comparing the variables with numbers but akshay said a good approach of sorting and comparing because i never thought i can sort strings.

He shown a way of converting that to arrays then sort then join and compare them because we can only sort arrays. Although it is not a ideal solution because it uses inbuilt functions this approach is good.

Has a TC - O(nlogn) , SC -O(N). SC is N because in js strings are immutable so the original string cant be modified so it can only store that in new variables so this approach is n space complexity but in some languages strings are mutable and they carry O(1) space complexity.

### Akshay Solution

Solved it by hashmap.Created a map and stored the count and then decreased the count as we encounter the variables and at last if it is not equal to 0 then we return false else true.

TC -O(N) , SC - O(1). Bcoz english lowercase only consists of 26 chars so although if we store every word it will be constant 26.ss

## Isomorphic Strings

I used a map to create one way mapping and check the reverse way using sets and maps lengths.

Akshay approach is clean overall because he used two way mapping and thats it the job is done with checks.

Im proud that i came with an a good solution although the code is not readable.Keep Improving.

## groupAnagrams

### Approach 1

I cant solve this problem by myself .Saw akshay video and solved it.

TC - N\*MLOGM

SC - N\*M

where n is the number of elements in the array and m is the max length of the elements length in a string within the array.

## Approach 2

This one is a optimized approach but the code looks more confusing.The only extra thing we do is here is key generation with delimiters with the count of the alphabets.If you have any doubts just go through his video.

TC - NLOGM

SC - N\*M

Other solved questions : [1221,3110,1108,3794,3280,1678]

Maps and Strings are deadly combination.You can mostly come with O(1) space complexity.

## rodsAndRings

The important thing i got remembered by this problem is set uses size instead of length and that one thing took me more time to solve the problem bcoz i used length instead of size so please remember it.

Other Problems Solved : [3461]
