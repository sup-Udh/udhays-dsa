// going to a specific place
// in the index and then change the
// value is what set is doing

class Node {
  constructor(value) {
    this.head = value;
    this.next = null;
  }
}

class LinkedList {
  constructor(value) {
    const newNode = new Node(value);

    this.head = newNode;
    this.tail = this.head;
    this.length = 1;
  }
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

  get(index) {
    if (index < 0 || index >= this.length) {
      return undefined;
    }
    let temp = (this.head = this.head);

    for (let i = 0; i < index; i++) {
      temp = temp.next;
    }
    return temp;
  }

  // set function code by using get code
  //
  //
  //
  set(index, value) {
    // using another function inside this function
    let temp = this.get(index);
    if (temp) {
      temp.value = value;
      return true;
    }
    return false;
  }
}

let trial = new LinkedList(10);
trial.push(4);
trial.push(20);
trial.push(99);
