class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    length = 1;
  }
}

class LinkedList {
  constructor(value) {
    const newNode = new Node(value);
    this.head = newNode;
    this.tail = this.head;
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }

  reverse() {
    // keeping head inside temp
    let temp = this.head;
    // moving head to tail
    this.head = this.tail;
    // moving tail to temp
    this.tail = temp;
    // next value to temp
    let next = temp.next;

    let prev = null;
    // till we reach the end of the nodes
    for (let i = 0; i < this.length; i++) {
      next = temp.next;
      temp.next = prev;
      prev = temp;
      temp = next;
    }
    return this;
  }
}
