// LeetCode - 203. Remove Linked List Elements

function removeElements(head, val) {
  let sentinelNode = new ListNode();
  sentinelNode.next = head;
  let prev = sentinelNode;
  while (prev && prev.next) {
    if (prev.next.val == val) {
      prev.next = prev.next.next;
    } else {
      prev = prev.next;
    }
  }
  return sentinelNode.next;
}

let head = [1, 2, 6, 3, 4, 5, 6];
let val = 6;

console.log(removeElements(head, val));