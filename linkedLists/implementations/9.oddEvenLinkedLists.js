// LeetCode - 328. Odd Even Linked List

function oddEvenList(head) {
  if (head == null) return null;
  if (head.next == null) return head;
  let odd = head;
  let even = head.next;
  let evenStart = even;
  while (odd.next && even.next) {
    odd.next = odd.next.next;
    even.next = even.next.next;
    odd = odd.next;
    even = even.next;
  }
  odd.next = evenStart;
  return head;
}
let head = [1, 2, 3, 4, 5];
console.log(oddEvenList(head));
