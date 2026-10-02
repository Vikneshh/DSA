// LeetCode - 234. Palindrome Linked List

function isPalindrome(head) {
  // find the  middle
  let slow = (fast = head);
  let middle = null;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    middle = slow;
  }

  // reverse the second half

  let prev = null;
  let curr = middle;
  while (curr) {
    let temp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = temp;
  }

  // Checking for palindrome

  let firstList = head;
  let secondList = prev;
  // First list doesnt point to null at correct place so check the secondlist pointing to null
  while (secondList) {
    // compare values(.val) not nodes bcoz comparing nodes will always be false
    if (secondList.val !== firstList.val) {
      return false;
    }
    firstList = firstList.next;
    secondList = secondList.next;
  }
  return true;
}

let head = [1, 2, 2, 1];
console.log(isPalindrome(head));
