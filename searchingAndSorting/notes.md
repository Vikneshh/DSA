## binarySearch

Binary Search can only be implemented on a sorted array.It doesnt work on unsorted arrays.
It comes with O(log n) time complexity which is exponentially less than O(n) and O(1) space complexity.

## bubbleSort

Bubble Sort is comparing two elements and swap them on a nutshell and bubbling up the largest element to the end.

The main part in the j loop if you see is -i on arr.length which is important for optimization because after one iteration of the inner loop no matter what the largest element will be gone to the end so there is no point in comparing it.

And another thing on both loops -1 for arr.length which is also important becuase in in swapping we already take the next element for swapping so at the end for penultimate number while comparing n we take n+1 too so we dont need to go for the last element.

```
Time Complexity is O(n*n)
Space Complexity is O(1)
```
Due to the worst time complexity of n square in bubble sort it is not used in production codes but it is good to know them.

And another thing we faced is what if the array is already sorted then the whole n\*n is a waste.So you thought after completing the inner loop we can compare both arrays are same or not which is obviously a noobie approach.But he did it with a flag ,it is as simple as that.

And compare your solution with his in terms of optimization and loop execution where you used a while and for loop god knows why.Mistaked and learned a lot.
