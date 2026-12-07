partitionList(x) {
        // creating two dummy nodes:
        
        let less = new Node(0);
        let greater = new Node(0);
        
        
        // pointers: 
        let lessTail = less;
        let greaterTail = greater;
        let current = this.head;

        
        while(current !== null){
        let next = current.next;
        
        if(current.value < x ){
            lessTail.next = current;
            lessTail = lessTail.next;
        }else {
            greaterTail.next = current;
            greaterTail = greaterTail.next;
            
            
        }
        current = next
        
        }
        greaterTail.next = null;
        lessTail.next = greater.next;
        this.head = less.next !== null ? less.next: greater.next;
        
        
        
        
        
        //                ✏️  WRITE YOUR CODE HERE ✏️
        // +=========================================================+
        // | Description:                                            |
        // | - Put every node with a value less than x before every  |
        // |   node with a value of x or more.                       |
        // | - Keep the original order inside each group.            |
        // | - Move the nodes. Don't change values or make new nodes |
        // |   (two dummy nodes are fine).                           |
        // | - Update head. Empty list: do nothing.                  |
        // |                                                         |
        // | Steps:                                                  |
        // | 1. Write your code below this box.                      |
        // | 2. Click Run tests.                                     |
        // | 3. To see what the demo printed, click                  |
        // |    testDemoOutput, then User logs. Compare it to        |
        // |    EXPECTED OUTPUT at the bottom of index.js.           |
        // +=========================================================+
    }

}
