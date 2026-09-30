//LeetCode -  141. Linked List Cycle

function hasCycle(head) {
  if (head == null) return false;
  let newSet = new Set();
  let curr = head;
  while (curr) {
    if (newSet.has(curr)) return true;
    newSet.add(curr);
    curr = curr.next;
  }
  return false;
}

let head = [3, 2, 0, -4];
let pos = 1;
