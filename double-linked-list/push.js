class Node{
	constructor(value){
		this.value = value,
		this.next = null,
		this.prev = null
	}
}

class DoubleLinkedList{
	constructor(value){
		const newNode = new Node(value);
		this.head = newNode;
		this.tail = newNode;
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
	}


let doubleLinkedList = new DoubleLinkedList(1)
doubleLinkedList.push(10);
doubleLinkedList.push(15);