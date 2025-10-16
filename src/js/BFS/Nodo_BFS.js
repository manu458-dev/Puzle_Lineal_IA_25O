class Nodo_BFS {
    constructor(value = null) {
        this.value = value;
        this.childrens = [];
        this.parent = null;
    }

    setChildrens(childrens, parent) {
        this.childrens = childrens;
        if(this.childrens != null) {
            for(let i = 0; i<this.childrens.length; i++) {
                this.childrens[i].parent = parent
            }
        }
    }
}

export default Nodo_BFS;