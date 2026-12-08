// adding values to the queue will add to the end of the
// node, queue will always add to the end

enqueue(value){
    const newNode = new Node(value);
    if(this.length == 0){
        this.first = newNode;
        this.last = newNode;

    }else{
        this.last.next = newNode;
        this.last = newNode;


    }
    this.length ++
    return this 
}