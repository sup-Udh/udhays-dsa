// creating the node value:
class Node {
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class Stack {
    constructor(value){
        const newNode = new Node(value)
        this.top = newNode;
        this.height = 1; // or can be called as length as well
    }

}
let myStack = new Stack(11);