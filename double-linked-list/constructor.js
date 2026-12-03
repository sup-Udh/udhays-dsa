// will have value,next and mainly new item prev

// will have value,next and mainly new item prev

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
		this.tail =  newNode;
		this.length = 1;

	}
}

let myDoublyLinkedList = new DoubleLinkedList(7)
myDoublyLinkedList

// output: 

// DoubleLinkedList {head: Node, tail: Node, length: 1}
// head
// : 
// Node {value: 7, next: null, prev: null}
// length
// : 
// 1
// tail
// : 
// Node {value: 7, next: null, prev: null}
// [[Prototype]]
// : 
// Object