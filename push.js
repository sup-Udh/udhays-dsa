class Node{
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor(value) {
        const newNode = new Node(value);
        this.head = newNode
        this.tail = this.head // pointers
        this.length = 1;
    }

    push(value) {
        const newNode = new Node(value)
        // incase no nodes are present whatever is being pushed first becomes 
        //the head and the tail
        if(!this.head){
            this.head = newNode
            this.tail = newNode
            
        }else {
            this.tail.next = newNode
            this.tail = newNode
        }
        this.length++
        return this
    }
}


let trial = new LinkedList(10);
trial.push(4);
trial.push(20);
trial.push(99);
