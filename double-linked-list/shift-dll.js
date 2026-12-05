// remove the first element completely and then put in a new one 
// basically removing the head and replacing it with a new head

class Node {
	constructor(value){
		this.value = value;
		this.next = null;
		this.prev = null;
	}
}

class LinkedList {
	shift(){
		if(this.length === 0) return undefined;

		let temp = this.head;
		if(this.length === 1){
			this.head = null 
			this.tail = null;
		}
		else{
			// moving it to the next element
			this.head = this.head.next;
			// then removing it from then ext element
			this.head.prev = null;
			temp.next = null;
		}
		this.length--
		return temp
	}

}