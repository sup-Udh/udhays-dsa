class Node {
    constructor(value){
        this.value = value;
        this.next = null;

    }
}

class LinkedList {
    constructor(value){
        const newNode = new Node(value);
        this.head = newNode;
        this.tail = this.head;
        this.length = 1;

    }

    push(value){
        const newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;


        }else{
            this.tail.next = newNode;
            this.tail= newNode;

        }
        this.length++
        return this
    }

    get(index){
        for()
    }
}


let trial = new LinkedList(10);
trial.push(4);
trial.push(20);
trial.push(99);
