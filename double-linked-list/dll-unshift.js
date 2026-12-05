// we r moving the head element to a new element in unshift method//
// we'll be swithicn up the head element to the newly added element 

// the prev will be pointing to the old head eleemnt


class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
    
  }
}



class LinkedList {
  constructor(value) {
    const newNode = new Node(value);
    this.head = newNode;
    this.tail = this.head;
    this.length = 1;
  }
  // push function
  push(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }

  //MAJOR: UNSHIFT FUNCTION
  unshift(value){
  	const newNode = new Node(value);
  	if(this.length === 0){
  		this.head = newNode
  		this.tail = newNode;

  	}else{ 
  		newNode.next = this.head
  		this.head.prev = newNode
  		this.head = newNode

  	}
  	this.length++
  	return this;


  }
}
