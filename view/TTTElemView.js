export default class TTTElemView{
    #szElem = "";
    constructor(adat, index, szElem){
        this.index = index
        this.#szElem = szElem
        this.adat = adat
        this.megjelenit()
        this.elem = document.querySelector(".elem:last-child")
        this.esemenykezelo()
    }

    megjelenit(){
        let html = `<div class = "elem">
                        ${this.adat}
                    </div>`;
        this.#szElem.insertAdjacentHTML("beforeend", html);
    }

    esemenykezelo(){
        this.elem.addEventListener("click", ()=>{
            if(this.adat === ""){
                const e = new CustomEvent("kivalaszt", {detail : this.index});  
                window.dispatchEvent(e);
            }
        });
    }
}