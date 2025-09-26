import TTTElemView from "./TTTElemView.js";

export default class TTTView{
    #szElem = "";
    #allapotLista = []
    constructor(lista, szElem){
        this.#allapotLista = lista
        this.#szElem = szElem
        this.megjelenit()
    }

    megjelenit(){
        for (let index = 0; index < this.#allapotLista.length; index++) {
            new TTTElemView(this.#allapotLista[index], index, this.#szElem)
        }
    }
}