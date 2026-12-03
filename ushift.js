// adding a brand new node to point to
// the first node (basically making a new head) by removing he old one

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Linkedlist {
  constructor(value) {
    const NewNode = new Node(value);
    this.head = NewNode;
    this.tail = this.head;
    this.length = 1;
  }

  // push
  push(value) {
    const newNode = new Node(value);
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
  // unshift function code
  //
  //
  //
  //
  //
  // );

  unshift(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head; // making the newly added node the next head
      this.head = newNode;
    }
    this.length++;
    return this;
  }
}

let trial = new Linkedlist(10);
trial.push(4);
trial.push(20);
trial.push(99);
