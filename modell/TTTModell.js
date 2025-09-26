export default class TTTModell{
    #lista = ["","","","","","","","",""];
    #allapot = 0
    #vegeVanE
    constructor(){
    }

    getLista(){
        return this.#lista
    }

    getAllapot(){
        return this.#allapot
    }

    getVegeVanE(){
        return this.#vegeVanE
    }

    setAllapot(index){
        if (this.#allapot === 0) {
            this.#lista[index]="X"
            this.#allapot = 1
        }else{
            this.#lista[index]="O"
            this.#allapot = 0
        }
        
    }
}