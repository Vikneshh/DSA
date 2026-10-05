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
