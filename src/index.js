import { addHomeContent } from "./homePage.js"
import { addMenuContent } from "./menu.js"
import { addAboutContent } from "./about.js"

const btns = document.querySelectorAll(".buttons > button");
btns.forEach(btn => {
    btn.addEventListener("click", function(e){
        if (btn.textContent === "Home"){
            addHomeContent();
        }else if (btn.textContent === "Menu"){
            addMenuContent();
        }else{
            addAboutContent();
        }
    })
})

addHomeContent();


