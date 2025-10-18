import Node from "../utils/Node.js";
class PilasGLL {
    constructor() {
        this.cima = null;
    }

    push(value) {
        const newNode = new Node(value);  // Creamos un nuevo nodo con el valor

        newNode.next = this.cima;        // El siguiente nodo del nuevo nodo será el que estaba en la cima
        this.cima = newNode;  // Ahora la cima de la pila es el nuevo nodo
    }

    pop() {
       if(this.isEmpty() == true) {
        console.error("Stack is empty");
        return;
       } 

       let value = this.cima.value;
       this.cima = this.cima.next;
       return value;
    }

    isEmpty(){
        return this.cima == null;
    }

    showAllNodes() {
        let temp = this.cima;
        while(temp != null) {
            console.log(temp.value);
            temp = temp.next;
        }
    }

    clearStack() {
        this.cima = null;
    }
}

export default PilasGLL;