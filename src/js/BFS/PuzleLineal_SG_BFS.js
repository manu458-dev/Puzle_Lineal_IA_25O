
import Nodo_BFS from "./Nodo_BFS.js";
import ColasGLL from "./ColasGLL.js";

class PuzleLineal_SG_BFS {
    constructor() {
        this.cola = new ColasGLL();   // frontera
        this.visitados = new Set();   // estados visitados
        this.pathText = "";
        this.nodoFinal = null;
    }

    // Aplica uno de los tres operadores (L, C, R)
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

    // Compara si dos estados son iguales
    esMeta(estado, meta) {
        return estado.every((v, i) => v === meta[i]);
    }

    // Construcción del árbol y recorrido BFS
    createTree(initialState) {
        const estadoInicial = initialState;
        const estadoMeta = [1, 2, 3, 4];
        const operadores = ["L", "C", "R"];

        // Crear nodo raíz
        const nodoInicial = new Nodo_BFS(estadoInicial);
        this.cola.enqueue(nodoInicial);
        this.visitados.add(JSON.stringify(estadoInicial));

        console.log("🚀 Iniciando búsqueda BFS...");

        // Bucle BFS
        while (!this.cola.isEmpty()) {
            const nodoActual = this.cola.desenqueue();

            console.log("🔹 Explorando nodo:", nodoActual.value);

            // Verificar si alcanzamos el estado meta
            if (this.esMeta(nodoActual.value, estadoMeta)) {
                console.log("✅ Solución encontrada!");
                this.nodoFinal = nodoActual;
                this.mostrarCamino(nodoActual);
                return nodoActual;
            }

            // Generar hijos aplicando operadores
            const hijos = [];

            for (let op of operadores) {
                const nuevoEstado = this.aplicarOperador(nodoActual.value, op);
                const clave = JSON.stringify(nuevoEstado);

                // Evitar ciclos
                if (!this.visitados.has(clave)) {
                    const nuevoNodo = new Nodo_BFS(nuevoEstado);
                    nuevoNodo.parent = nodoActual;
                    hijos.push(nuevoNodo);

                    this.cola.enqueue(nuevoNodo);
                    this.visitados.add(clave);
                }
            }

            // Asignar los hijos al nodo actual (para visualizar el árbol)
            nodoActual.setChildrens(hijos, nodoActual);
        }

        console.warn("❌ No se encontró solución.");
        return null;
    }

    clearAll() {
        this.cola.clearQueue();
        this.visitados.clear();
        this.pathText = "";
        this.nodoFinal = null;
    }

    // Muestra el camino desde el estado inicial hasta la solución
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

export default PuzleLineal_SG_BFS;