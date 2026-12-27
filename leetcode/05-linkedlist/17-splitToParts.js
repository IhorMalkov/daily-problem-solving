class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

var splitListToParts = function (head, k) {
  let length = 0;
  let current = head;

  while (current) {
    length += 1;
    current = current.next;
  }

  const partSize = Math.floor(length / k);
  const largerParts = length % k;

  const result = [];

  current = head;
  for (let i = 0; i < k; i++) {
    const sublistSize = i < largerParts ? partSize + 1 : partSize;
    if (sublistSize === 0) {
      result.push(null);
    } else {
      const sublistHead = current;
      for (let j = 0; j < sublistSize - 1; j++) {
        current = current.next;
      }
      const nextNode = current.next;
      current.next = null;
      result.push(sublistHead);
      current = nextNode;
    }
  }
  return result;
};

const head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(4);
head.next.next.next.next = new ListNode(5);
head.next.next.next.next.next = new ListNode(6);
head.next.next.next.next.next.next = new ListNode(7);
head.next.next.next.next.next.next.next = new ListNode(8);
head.next.next.next.next.next.next.next.next = new ListNode(9);
head.next.next.next.next.next.next.next.next.next = new ListNode(10);

console.log(splitListToParts(head, 3));