// LeetCode - 24. Swap Nodes in Pairs

// Akshay Iterative Solution
function swapPairs(head) {
  if (!head || !head.next) return head;
  let dummy = new ListNode();
  dummy.next = head;
  let prev = dummy;
  let curr = head;
  let nextEl = curr.next;
  while (curr && curr.next) {
    prev.next = nextEl;
    curr.next = nextEl.next;
    nextEl.next = curr;

    prev = curr;
    curr = prev.next;
    nextEl = curr && curr.next;
  }
  return dummy.next;
}

// Akshay Recursive Solution
var swapPairs = function (head) {
  if (!head || !head.next) return head;
  let left = head;
  let right = head.next;

  left.next = swapPairs(right.next);
  right.next = left;
  return right;
};

let head = [1, 2, 3, 4];
console.log(swapPairs(head));
