console.log("Init file, starting!!");
import PuzleLineal_CG from "./src/js/BFS/PuzleLineal_CG.js";
import PuzleLineal_SG_DFS from "./src/js/DFS/PuzleLineal_SG_DFS.js";

// document.addEventListener("DOMContentLoaded", () => {
//     console.log("DOM generated succesfully");
//     GUI.generateGUI();
// });

let btnEnqueue = document.getElementById("enqueue");
let btnShowEqueue = document.getElementById("see-queue");
let btnDesEnqueue = document.getElementById("desenqueue");
let input = document.getElementById("input");

// let frontera = new ColasGLL();
let puzle = new PuzleLineal_CG(input.value);
let puzle2 = new PuzleLineal_SG_DFS();

btnEnqueue.addEventListener("click", ()=>{
    // puzle.insertTree(input.value);
    puzle2.createTree();
    console.warn("Haz encolado correctamente");
});

btnDesEnqueue.addEventListener("click",()=>{
    puzle2.deleteNodeStack();
    console.warn("Haz desencolado correctamente");
})

btnShowEqueue.addEventListener("click",()=>{
    console.warn("Estos son los nodos de la cola");
    puzle2.seeStack()
}); 