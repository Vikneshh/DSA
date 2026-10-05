// LeetCode - 19. Remove Nth Node From End of List

// Two Pass Method
function removeNthFromEnd(head, n) {
  let sentinelNode = new ListNode();
  sentinelNode.next = head;
  let prev = sentinelNode;
  let curr = head;
  let length = 0;
  while (curr) {
    length += 1;
    curr = curr.next;
  }
  let prevPos = length - n;
  for (let i = 1; i <= prevPos; i++) {
    prev = prev.next;
  }
  prev.next = prev.next.next;
  return sentinelNode.next;
}

let head = [1, 2, 3, 4, 5];
let n = 2;
console.log(removeNthFromEnd(head, n));
