
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor(value) {
        const newNode = new Node(value);
        this.head = newNode;
        this.tail = newNode;
        this.length = 1;
    }

    printList() {
        const values = [];
        let temp = this.head;

        while (temp !== null) {
            values.push(String(temp.value));
            temp = temp.next;
        }

        console.log(values.length ? values.join(" <-> ") : "empty list");
    }

    getHead() {
        if (this.head === null) {
            console.log("Head: null");
        } else {
            console.log("Head: " + this.head.value);
        }
    }

    getTail() {
        if (this.tail === null) {
            console.log("Tail: null");
        } else {
            console.log("Tail: " + this.tail.value);
        }
    }

    getLength() {
        console.log("Length: " + this.length);
    }

    makeEmpty() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    push(value) {
        const newNode = new Node(value);

        if (this.length === 0) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }

        this.length++;
        return this;
    }
    // DLL PARTION LIST

    partitionList(x) {
        if (this.head === null) return;

        let less = new Node(0);
        let greater = new Node(0);

        // pointers:
        let lessTail = less;
        let greaterTail = greater;

        // main pointer
        let current = this.head;

        while (current !== null) {
            // Save the next item before changing current's links
            let next = current.next;

            // Detach the current node from its original position
            current.next = null;
            current.prev = null;

            if (current.value < x) {
                lessTail.next = current;
                current.prev = lessTail;
                lessTail = current;
            } else {
                greaterTail.next = current;
                current.prev = greaterTail;

                // moving up
                greaterTail = current;
            }

            // moving the current:
            current = next;
        }

        // joining both the chains:
        lessTail.next = greater.next;

        if (greater.next !== null) {
            greater.next.prev = lessTail;
        }

        // Update head
        this.head = less.next !== null ? less.next : greater.next;

        // Update tail
        this.tail = greaterTail !== greater ? greaterTail : lessTail;

        // Fix the first and last node connections
        this.head.prev = null;
        this.tail.next = null;

        // length remains unchanged because we only rearranged nodes

        // SAVING THE NEXT ITEM
    }
}


// Test 1
let myDLL = new DoublyLinkedList(3);
myDLL.push(8);
myDLL.push(5);
myDLL.push(10);
myDLL.push(2);
myDLL.push(1);

myDLL.partitionList(5);
myDLL.printList();
myDLL.getHead();
myDLL.getTail();

console.log("Head prev: " + myDLL.head.prev);
console.log("Node 8 prev: " + myDLL.head.next.next.next.prev.value);
console.log("Tail prev: " + myDLL.tail.prev.value);


// Test 2
let second = new DoublyLinkedList(5);
second.push(8);
second.push(3);
second.push(10);
second.push(2);
second.push(4);

second.partitionList(3);
second.printList();
second.getTail();


// Test 3: Empty list
let empty = new DoublyLinkedList(1);
empty.makeEmpty();
empty.partitionList(5);
empty.printList();


/*
    EXPECTED OUTPUT:
    ----------------
    3 <-> 2 <-> 1 <-> 8 <-> 5 <-> 10
    Head: 3
    Tail: 10
    Head prev: null
    Node 8 prev: 1
    Tail prev: 5
    2 <-> 5 <-> 8 <-> 3 <-> 10 <-> 4
    Tail: 4
    empty list

*/
