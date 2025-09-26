import TTTModell from "../modell/TTTModell.js";
import TTTView from "../view/TTTView.js";

export default class TTTController{
    #szElem
    #tttModell = {}
    #tttLista = []
    constructor(){
        this.#tttModell = new TTTModell()
        this.#tttLista =  [...this.#tttModell.getLista()];
        this.#szElem = document.querySelector("article");
        this.#szElem.innerHTML = "";
        new TTTView(this.#tttLista, this.#szElem);
        this.esemenykezelo()
    }

    esemenykezelo(){
        window.addEventListener("kivalaszt", (event)=>{
            this.#tttModell.setAllapot(event.detail)
            this.#tttLista =  [...this.#tttModell.getLista()];
            this.#szElem.innerHTML = "";
            new TTTView(this.#tttLista, this.#szElem);
        }) 
    }
}