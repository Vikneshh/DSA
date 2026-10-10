// LeetCode -2. Add Two Numbers

function addTwoNumbers(l1, l2) {
  let newNode = new ListNode();
  let newNodeCopy = newNode;
  let carry = 0;
  while (l1 || l2 || carry) {
    let sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
    carry = Math.floor(sum / 10);
    let number = sum % 10;
    let numberNode = new ListNode(number);
    newNode.next = numberNode;
    newNode = newNode.next;

    l1 = l1 && l1.next;
    l2 = l2 && l2.next;
  }
  return newNodeCopy.next;
}
let l1 = [2, 4, 3];
let l2 = [5, 6, 4];
console.log(addTwoNumbers(l1, l2));
