// find the kth element basically from the end the end would be starting starting
// from 1 and the start wud be the last element in the list, also we cannot calc length of the
// list and go throu it only once

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor(value) {
    const newNode = new Node(value);
    this.head = newNode;
    this.tail = newNode;
  }

  // we'll be taking index as an value to the pair
  kthelement(k) {
    let fast = this.head;
    let slow = this.head;

    // phase 1 moving the fast node k times
    for (let i = 0; i < k; i++) {
      if (fast === null) {
        return null;
      }
      fast = fast.next;
    }
    // moving both pointers together
    while (fast !== null) {
      fast = fast.next;
      slow = slow.next;
    }

    return slow;
  }
}
