## designALinkedLists

This is such a headache problem .Always go through this problem to get a handson.Made many mistakes even after solving them after watching videos so please always go through it once in a while.

## middleLinkedLists

I overcomplicated the approach by checking for fast.next.next.It doesnt matter if that becomes null so checking fast and fast.next is enough to solve the problem given by akshay

## linkedListsCycle

This is a straightforward problem solved using N space complexity but akshay said there is a better SC for this question using another algorithm but i cant think of any so we will see the next video to find it out.

**Floyd Cycle Finding Algorithm :**

Floyd's Cycle-Finding Algorithm is a two-pointer technique that uses a slow pointer moving one step at a time and a fast pointer moving two steps at a time to detect a cycle and find its starting node in linear time and constant space.

It is also known as **Tortoise and the Hare algorithm**.

I have added that code on the file please go through it .Akshay solved it slightly differently but it is my solution by listening to his algo explanation.

## palindromeLinkedLists

At first i thought of reversing the linked lists and compare them but i found out that we cant compare them.Akshay showed a solution in which at first he find the middle element and then reverse the second list which is present after the middle element then at the end they compare the first lists and second lists **values not nodes**

## removeElement

Cant accept the fact you cant solve this problem da.

Anyway akshay introduced the concept of using **Sentil Nodes(Guard Nodes)**. Other than that this is a simple problem but its just tricky because of utilising a new concept of sentinel nodes.

## removeNthNodeFromList

### Two Pass Method

Whenever you encounter the word deletion in linked lists always use **Sentinel Node**.
First pass found the length and second pass moved the pointer.

### One Pass Method

He used a two pointer approach in which he started the first at nth position from start while he started the second at the sentinelNode itself.So essentially when the first.next is null then the second will be at the previous index to nthnode from last so you can remove it easily.
He claims it as one pass approach and i thought he is running two loops then why one pass.But it turns out the loops run for n/2 elements.So n/2+n/2 = n.And it is a best approach too.

## deleteDuplicates

Solved it but encountered an edge case and used an else if statement and all testcases are passed but im not satisfied with my code.

And then akshay code was so simple no pointers etc just straightforward code and i thought i found a bug in his code for my testcase which contains three duplicates of a number because he checks only 2, curr and curr.next and moves to curr.next.next so i thought it would fail for my testcase and when i run it , it passed , so then i debugged and dry run it and it turns out although it fixes the element it got checked in next pass.

My instinct failed but learned that his code works perfectly and is readable too.

## oddEvenLinkedLists

I found the approach myself and wrote the code for it but i was returning odd instead of head. Odd was pointing to last element and head is the correct pointer to return and understood that by the akshay's code.

Always remember the odd and even are references to the same node so when you make modifications in them it affects head and that's why returning head results in answer or else it wont.

## sumOfNumbers

I have no idea on how to solve these problem .Saw akshay solution and solved it.Practice more on it.

## rotateLists

I have took much time and solved with O(N SQUARE) TC at first successful submission.With some more time i reduced the complexity from n2 to n with many for loops which made the code very clumsy.

But akshay used two pointer fast and slow like in removing from nth node problem, he started one at head and another at kth position and that made the whole problem easy from there because of this two pointer approach.

Final TC is O(N) and SC is O(1) with better code readability.

## 12.swapNodesInPair

No idea on how to solve this, seen akshay solution and solved it.

### Iterative Approach

Thing to take away from this sum is adding sentinel node and maintaining three pointers (prev,curr,next) and put them in a loop and swap them iteratively until curr &&curr.next is there.

TC - O(N) , SC - O(1)

### Recursive Approach

Tricky to understand but its easier to implement codewise.But space complexity wise using recursion for this solution is not good because it puts elements in the call stack before other ones gets executed.It puts n/2 functions in call stack to successfully execute it.So always go with iterative approach for this problem. It is easier to understand too.

TC - O(N) , SC - O(N)

**Note:** All Linked Lists will mostly be Time Complexity : O(N) and Space Complexity : O(1)
