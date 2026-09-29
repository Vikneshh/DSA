// LeetCode - 206. Reverse Linked List

function reverseList(head) {
  if (head == null) return null;
  let prev = null;
  let curr = head;
  while (curr) {
    let temp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = temp;
  }
  return prev;
}
let head = [1, 2, 3, 4, 5];
// Easy peasy problem .You done it but after some console logging but its alright.
