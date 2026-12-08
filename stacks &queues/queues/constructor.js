class Node {
    constructor(value){
        this.value = value;
        this.next = null
    }
}

class Queue {
    constructor(value){
        const newNode = new Node(value);
        const first = newNode;
        const last = newNode;
        this.length  = 1;


    }
}