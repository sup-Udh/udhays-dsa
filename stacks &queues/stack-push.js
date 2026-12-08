// adding the new element to the stack or on top of
//  the stack we'll me adding 
// it on 

push(value){
    const newNode= new Node(value)
    // check if its empty
    if(this.height === 0){
        this.top = newNode;
    }else{
        this.top.next = newNode;

    }
    // incremenet length by 1
    this.length++
    return this
}