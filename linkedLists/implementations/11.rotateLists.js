// LeetCode - 61. Rotate List

// My Solution first iteration
function rotateRight(head, k) {
  if (k == 0 || !head || !head.next) return head;
  let start = head;
  let curr = head;
  let prev = null;
  let size = 0;
  while (curr) {
    size++;
    curr = curr.next;
  }
  k = k > size ? Math.floor(k % size) : k;
  curr = head;
  while (k > 0) {
    while (curr.next) {
      prev = curr;
      curr = curr.next;
    }
    curr.next = start;
    start = curr;
    prev.next = null;
    k--;
  }
  return start;
}

// My solution after many iteration for hours

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var rotateRight = function (head, k) {
  if (k == 0 || !head || !head.next) return head;
  let start = head;
  let curr = head;
  let prev = new ListNode();
  let size = 0;
  while (curr) {
    size++;
    curr = curr.next;
  }
  k = k >= size ? Math.floor(k % size) : k;
  curr = head;
  if (k > 0) {
    for (let i = 0; i < size - k; i++) {
      prev = curr;
      curr = curr.next;
    }
    prev.next = null;
    start = curr;
    for (let i = size - k + 1; i <= size; i++) {
      prev = curr;
      curr = curr.next;
    }
    prev.next = head;
  }

  return start;
};

// Akshay Solution

var rotateRight = function (head, k) {
  if (!head || !head.next) return head;
  let curr = head;
  let size = 0;
  while (curr) {
    size++;
    curr = curr.next;
  }
  k = Math.floor(k % size);
  let slowPointer = head;
  let fastPointer = head;
  for (let i = 1; i <= k; i++) {
    fastPointer = fastPointer.next;
  }
  while (fastPointer.next) {
    slowPointer = slowPointer.next;
    fastPointer = fastPointer.next;
  }
  fastPointer.next = head;
  head = slowPointer.next;
  slowPointer.next = null;

  return head;
};

let head = [1, 2, 3, 4, 5];
let k = 2;

console.log(rotateRight(head, k));
