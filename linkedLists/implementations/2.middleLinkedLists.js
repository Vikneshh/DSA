// 876. Middle of the Linked List

// My solution

function middleNode(head) {
  let extraPointer = head;
  let curr = head;
  while (extraPointer) {
    if (extraPointer.next != null && extraPointer.next.next != null) {
      extraPointer = extraPointer.next.next;
      curr = curr.next;
    } else {
      curr = extraPointer.next ? curr.next : curr; //to go to next element bcoz of ques
      extraPointer = null;
    }
  }
  return curr;
}

// Akshay Solution

var middleNode = function (head) {
  let slow = head;
  let fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
};

let head = [1, 2, 3, 4, 5, 6];
// let head = [1,2,3,4,5];
