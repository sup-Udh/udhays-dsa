pop(value){
    if(this.height === 0) return undefined;

    let temp = this.top;
    this.top = this.top.text;
    // breaking it off from the rest of the stack;

    temp.next = null


    this.length--
    return temp;

}