import Node from "../utils/Node.js";
class ColasGLL {
    constructor() {
        this.front = null;
        this.bottom = null;
    }

    enqueue(value) {
        let newNode = new Node(value);
    
        if (this.isEmpty()) {
                console.info("Nuevo nodo");
                this.front = newNode;
                
            } else {
                console.info("Agregando otro nodo");
                this.bottom.next = newNode; 
            }

            this.bottom = newNode;
    }

    desenqueue() {
         if (this.isEmpty()) {
            console.warn("La cola está vacía");
            return null;
        }

        console.log(this.front);
        const removedValue = this.front.value;
        this.front = this.front.next;

        // Si se eliminó el último nodo
        if (this.front === null) {
            this.bottom = null;
        }

        return removedValue;
    }

    showAllNodes() {
        if (this.isEmpty()) {
            return "La cola está vacía";
        }
        let temp = this.front; // Empezar desde el frente
 
        let output = "";
        while (temp != null) { // Condición para incluir todos los nodos
            output += temp.value.value + " <- ";
            temp = temp.next;
        }

        console.log(JSON.stringify(output))
        //return output; // Retornar la cadena para usarla fuera del método
    }

    isEmpty() {
        return this.front == null;
    }

    clearQueue() {
        this.front = null;
        this.bottom = null;
    }
}

export default ColasGLL;