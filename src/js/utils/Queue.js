import Node from "./Node.js";
//posiblemente eliminar
class Queue {
    constructor() {
        this.front = null;
        this.bottom = null;
    }

    enqueue(value) {
        let newNode = new Node(value);
        console.log(newNode)
        if(this.isEmpty()) {
            this.front = this.bottom = newNode;
        }
        else {
            this.bottom.next = newNode;
            this.bottom = newNode;
        }
    }

    pop() {

    }

    showAllNodes() {
        let temp = this.front;
        let output = "";
        while (temp !== null) {
            output += temp.value + " <- ";
            temp = temp.next;
        }
    }

    isEmpty() {
        return this.front == null;
    }
}

export default Queue;