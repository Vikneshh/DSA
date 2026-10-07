// LeetCode - 83. Remove Duplicates from Sorted List

// My Solution
var deleteDuplicates = function (head) {
  if (head == null) return null;
  let x = head;
  let y = head.next;
  while (x && y) {
    if (x.val < y.val) {
      x.next = y;
      x = y;
      y = y.next;
    } else if (y.next == null) {
      x.next = null;
      break;
    } else {
      y = y.next;
    }
  }
  return head;
};

// Akshay Solution

var deleteDuplicates = function (head) {
  let curr = head;
  while (curr && curr.next) {
    if (curr.val === curr.next.val) {
      curr.next = curr.next.next;
    } else {
      curr = curr.next;
    }
  }
  return head;
};

let head = [1, 1, 2, 3, 3];
console.log(deleteDuplicates(head));
