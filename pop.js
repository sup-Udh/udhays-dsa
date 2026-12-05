class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
    
  }
}

class LinkedList {
  constructor(value) {
    const newNode = new Node(value);
    this.head = newNode;
    this.tail = this.head;
    this.length = 1;
  }
  // push function
  push(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }
  // removing a value out of the linked list
  pop(value) {
    // if no head existds then
    if (!this.head) return undefined;
    let temp = this.head;
    let pre = this.head;

    // creating a while loop to go throu thelinked list with temp and pre
    while (temp.next) {
      pre = temp;
      temp = temp.next; // move to next elemment
    }
    // supposed reached where the element has next as null we stop the pre before the temp
    this.tail = pre;
    this.tail.next = null;
    this.length--;
    // incase we have only one item in the linked list as the LL starts from 0;

    if (this.length === 0) {
      this.head = null;
      this.tail = null;
    }

    return temp;
  }
}

let trial = new LinkedList(10);
trial.push(4);
trial.push(20);
trial.push(99);
