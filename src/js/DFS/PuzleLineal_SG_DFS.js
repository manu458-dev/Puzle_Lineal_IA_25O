import Nodo_DFS from "./Nodo_DFS.js";
import PilasGLL from "./PilasGLL.js";

class PuzleLineal_SG_DFS {
    // Aqui implementa el Nodo, pila de frontera y lista de visitados
    constructor() {
        this.visitados = new Set();
        this.pila = new PilasGLL();
    }

    createTree() {
        const estadoInicial = [4, 2, 3, 1];
        const estadoMeta = [1, 2, 3, 4];

        const nodoInicial = new Nodo_DFS(estadoInicial);

        this.pila.push(nodoInicial);
        
    }

    seeStack() {
        this.pila.showAllNodes();
    }

    deleteNodeStack() {
        let a = this.pila.pop();
        console.log(a);
    }
}

export default PuzleLineal_SG_DFS;