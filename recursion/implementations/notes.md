## Recursion

Recursion is a technique where a function calls itself to solve a problem by breaking it down into smaller sub-problems.

### Base Condition:

Every function call in recursion is stored in the call stack. If the recursion is too deep or has no base condition, the call stack keeps growing until memory is exhausted, causing a stack overflow error.
A base condition is essential in recursion. It stops the recursion when a certain condition is met. Without it, recursion goes infinite and causes a stack overflow. if (num === 0) return;.

### Approach:

Problem: Print numbers from n to 1 using recursion.
Print the number.
Recurse with num - 1.
Stop when num === 0.

### Time Complexity: O(n)

one function call per number from n to 1.

### Space Complexity: O(n)

Due to recursive call stack frames.

## sumOfNumbersInArray

This problem looks easy but while solving with recursion without traditional for loop you made many mistakes and you dont have an idea of how to solve it recursively so please look at it more when you get time.

## isPowerOfTwo

You got the idea to solve this but you dont know the function names and got to know them by referring on the google so it is quite good of a question to go through.

But akshay asked you to solve it using recursion but you dont know how to do it.So Please look at his solution in the code too.

## generateFibSequence

Actually you took hint from gpt and solved the problem but you dont have any idea in depth on how to solve this.Always look at how other people with less runtime solving it to learn more about it.

**Note :** Everything that can be solved with a for loop (iteration) can also be solved using recursion
