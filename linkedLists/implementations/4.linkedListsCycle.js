//LeetCode -  141. Linked List Cycle

// O(N) Space complexity approach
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

// O(1) Space Complexity approach

var hasCycle = function (head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (fast === slow) return true;
  }
  return false;
};

let head = [3, 2, 0, -4];
let pos = 1;
