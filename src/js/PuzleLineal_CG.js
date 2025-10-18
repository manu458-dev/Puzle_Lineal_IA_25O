import PuzleLineal_SG_BFS from "./BFS/PuzleLineal_SG_BFS.js";
import PuzleLineal_SG_DFS from "./DFS/PuzleLineal_SG_DFS.js";

class PuzleLineal_CG {
    static generateGUI() {
        let boxes = document.getElementsByClassName("box");
        let btnChangeDiposition = document.querySelector(".btn-diposition");
        let btnBFS = document.querySelector(".btn-BFS");
        let btnDFS = document.querySelector(".btn-DFS");
        let textPath = document.querySelector(".text-path");
        let btnInverse = document.querySelector(".btn-inverse");

        let currentState = 0;
        let array = [1,2,3,4];

        let puzle_BFS = new PuzleLineal_SG_BFS();
        let puzle_DFS = new PuzleLineal_SG_DFS();

        function newArrayOrder() {
            let numbers = [1,2,3,4];
            for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
            }

            return numbers;
        }
        function aplicarOperador() {
            let nuevo = [...array];
            switch (currentState) {
                case 0: // Intercambia 0 y 1
                    [nuevo[0], nuevo[1]] = [nuevo[1], nuevo[0]];
                    currentState = 1;
                    break;
                case 1: // Intercambia 1 y 2
                    [nuevo[1], nuevo[2]] = [nuevo[2], nuevo[1]];
                    currentState = 2;
                    break;
                case 2: // Intercambia 2 y 3
                    [nuevo[2], nuevo[3]] = [nuevo[3], nuevo[2]];
                    currentState = 0;
                    break;
            }
            return nuevo;
        }

        btnChangeDiposition.addEventListener("click", ()=>{
            console.warn("Has cambiado la diposición del puzle");
            array = newArrayOrder();
            for(let i = 0; i<boxes.length; i++) {
                boxes[i].textContent = array[i];
            }
        });

        btnBFS.addEventListener("click", ()=>{
            console.warn("Buscando por BFS");
            puzle_BFS.clearAll();
            puzle_BFS.createTree(array);
            textPath.textContent = puzle_BFS.obtenerCamino();
        });

        btnDFS.addEventListener("click", ()=>{
            console.warn("Buscando por DFS");
            puzle_DFS.clearAll();
            puzle_DFS.createTree(array);
            textPath.textContent = puzle_DFS.obtenerCamino();
        });

        btnInverse.addEventListener("click", ()=>{
            console.warn("Has hecho una operación de inversión");
            array = aplicarOperador();
            for(let i = 0; i<boxes.length; i++) {
                boxes[i].textContent = array[i];
            }
        })
    }
}

export default PuzleLineal_CG;