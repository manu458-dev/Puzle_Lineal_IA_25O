import Nodo_DFS from "./Nodo_DFS.js";
import PilasGLL from "./PilasGLL.js";

class PuzleLineal_SG_DFS {
    // Aqui implementa el Nodo, pila de frontera y lista de visitados
    constructor() {
        this.visitados = new Set();
        this.pila = new PilasGLL();
        this.pathText = "";
        this.nodoFinal = null;
    }

     aplicarOperador(estado, operador) {
        let nuevo = [...estado];
        switch (operador) {
            case "L": // Intercambia 0 y 1
                [nuevo[0], nuevo[1]] = [nuevo[1], nuevo[0]];
                break;
            case "C": // Intercambia 1 y 2
                [nuevo[1], nuevo[2]] = [nuevo[2], nuevo[1]];
                break;
            case "R": // Intercambia 2 y 3
                [nuevo[2], nuevo[3]] = [nuevo[3], nuevo[2]];
                break;
        }
        return nuevo;
    }

    esMeta(estado, meta) {
        return estado.every((v, i) => v === meta[i]);
    }

    createTree(initialState) {
        const estadoInicial = initialState;
        const estadoMeta = [1, 2, 3, 4];
        const operadores = ["L", "C", "R"];

        const nodoInicial = new Nodo_DFS(estadoInicial);
        this.pila.push(nodoInicial);
        this.visitados.add(JSON.stringify(estadoInicial));

        console.log("🚀 Iniciando búsqueda BFS...");

        while(!this.pila.isEmpty()) {
            const nodoActual = this.pila.pop();

            console.log("🔹 Explorando nodo:", nodoActual.value);

            if(this.esMeta(nodoActual.value, estadoMeta)) {
                console.log("✅ Solución encontrada!");
                this.mostrarCamino(nodoActual);
                this.nodoFinal = nodoActual;
                return nodoActual;
            }

            const hijos = [];
            for(let op of operadores) {
                const nuevoEstado = this.aplicarOperador(nodoActual.value, op);
                const clave = JSON.stringify(nuevoEstado);

                // Evitar ciclos
                if (!this.visitados.has(clave)) {
                    const nuevoNodo = new Nodo_DFS(nuevoEstado);
                    nuevoNodo.parent = nodoActual;
                    hijos.push(nuevoNodo);

                    this.pila.push(nuevoNodo);
                    this.visitados.add(clave);
                }

                // Asignar los hijos al nodo actual (para visualizar el árbol)
                nodoActual.setChildrens(hijos, nodoActual);
            }
        }
    }

    seeStack() {
        this.pila.showAllNodes();
    }

    deleteNodeStack() {
        let a = this.pila.pop();
    }

    clearAll() {
        this.pila.clearStack();
        this.visitados.clear();
        this.pathText = "";
        this.nodoFinal = null;
    }

    mostrarCamino(nodoFinal) {
    let camino = [];
    let actual = nodoFinal;

    while (actual != null) {
        camino.unshift(actual.value);
        actual = actual.parent;
    }

    console.log("🧩 Camino de solución:");
    camino.forEach((estado, i) => {
        console.log(`Paso ${i}: [${estado.join(", ")}]`);
    });
    }

    obtenerCamino() {
        let camino = [];
        let actual = this.nodoFinal;

        while (actual != null) {
            camino.unshift(actual.value);
            actual = actual.parent;
        }

        console.log("🧩 Camino de solución:");
        camino.forEach((estado) => {
            this.pathText += " -> " + estado; 
        });

        return this.pathText;
    }
}

export default PuzleLineal_SG_DFS;