class Node {
	constructor(value){
		this.value = value;
		this.next = null;
		this.prev = null;

	}
}

class LinkedList {
	constructor(value){
		const newNode = new Node(value);
		this.head = newNode;
		this.tail =  newNode;
		this.length = 1;


	}


		push(value){
		const newNode = newNode(value);
		if(!this.head){
			this.head = newNode;
			this.tail = newNode;

		}
		else{
			this.tail.next = newNode;
			// prev shd point to the tail already 
			// exsiting in the list
			newNode.prev = this.tail;
			// tail as usal becomes the newnode that we r adding in the end 

			this.tail = newNode;


		}
		this.length++
		return this;
	}


	pop(value){
		// when no items are present
		if(this.length === 0) return undefined
		let temp = this.tail
		// only when one element is present
		if(this.length === 1){
			this.head = null
			this.tail = null
		}else{

		this.tail = this.tail.prev
		this.tail.next = null
		temp.prev  = null
	}
			this.length--
			return temp

	}


}