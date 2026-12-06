insert(index, value){
    // using unshift if the index is at 0th or the first elemnt 
    if(index === 0) return this.unshift(value);
    if(index === this.length) return this.push(value);
    if(index < 0 || index > this.length) return false;

    // now if we r entering in the middle
    const newNode = new Node(value);
    const before = this.get(index -1 );
    const after = before.next
    before.next = newNode;
    newNode.prev = before;
    newNode.next = after;
    after.prev = newNode
    this.length++
    return true

}