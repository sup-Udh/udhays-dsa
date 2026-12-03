// removes the head item from the node class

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
    this.tail = this.head;
    this.lenth = 1;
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
    this.lenth++;
    return this;
  }

  shift() {
    if (!this.head) {
      return undefined;
    } // removes the head item from the node class

    class Node {
      constructor(value) {
        this.value = value;
        this.next = null;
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
        }

        let trial = new LinkedList(10);
        trial.push(4);
        trial.push(20);
        trial.push(99);
      }
    }
