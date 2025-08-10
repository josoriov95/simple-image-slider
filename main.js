/// <reference lib="dom" />
class IndexSibling{
    static get(element){
        let children = element.parentNode.children;

        for(let i = 0; i < children.length; i++){
            let child = children[i];
            if(child == element) return i;
        }
    }
}

class Slider {
    constructor(selector, movement=true) {
        this.move = this.move.bind(this);
        this.moveByButton = this.moveByButton.bind(this);
        this.movement = movement;
        /** @type {HTMLDivElement} */
        this.slider = document.querySelector(selector);
        /** @type {HTMLDivElement} */
        this.container = this.slider.querySelector(".container");
        /** @type {HTMLCollection} */
        this.images = this.container.querySelectorAll("img");
        /** @type {HTMLUListElement} */
        this.controls = this.slider.querySelector(".controls ul");
        this.interval = null;
        this.cont = 0;
        this.start();
        this.buildControls();
        this.bindEvents();
    }

    start() {
        if(!this.movement) return;
        this.interval = setInterval(this.move, 6000);
    }
    restart(){
        if(this.interval) clearInterval(this.interval);
        this.start();
    }
    bindEvents() {
        this.controls.querySelectorAll("li").forEach(
            item => item.addEventListener('click', this.moveByButton)
        );
    }

    buildControls() {
        for (let i = 0; i < this.images.length; i++) {
            /** @type {HTMLLIElement} */
            let control = document.createElement("li");
            if (i == 0) control.classList.add("active");
            this.slider.querySelector(".controls ul").appendChild(control);
        }
    }

    moveByButton(e) {
        let index = IndexSibling.get(e.currentTarget);
        this.cont = index;
        this.moveTo(index);
        this.restart();
    }

    move() {
        this.cont++;
        if (this.cont == this.images.length) {
            this.cont = 0;
        }
        this.moveTo(this.cont);
    }
    resetActive() {
        this.controls.querySelector("li.active").classList.remove("active");
    }
    moveTo(index) {
        const slideWidth = this.images[0].offsetWidth + 20;
        const offset = slideWidth * index;
        this.container.style.transform = `translateX(-${offset}px)`;
        this.resetActive();
        this.controls.querySelector(`li:nth-child(${index + 1})`).classList.add("active");
    }
}

(() => {
    new Slider(".slider");
})();
