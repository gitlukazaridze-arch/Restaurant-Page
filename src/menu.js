import img1 from "./margherita-pizza-with-cheese.jpg"
import img2 from "./Chicken Alfredo.jpg"
import img3 from "./Caesar Salad.jpg"
import img4 from "./Grilled Salmon.jpg"
import img5 from "./juicy-cheeseburger-rustic-wooden-board.jpg"
import img6 from "./Beef Stroganoff.jpg"
import img7 from "./Burrito.jpg"
import img8 from "./hamburger.jpg"
import img9 from "./lasagna.jpg"
import img10 from "./Pad Thai.jpg"
import img11 from "./paella.jpg"
import img12 from "./Risotto.jpg"
import img13 from "./Spaghetti-Carbonara.jpg"
import img14 from "./sushi.jpg"
import img15 from "./tacos.jpg"
import "./menu.css"


const div1 = document.createElement("div");
const h31 = document.createElement("h3");
const image1 = document.createElement("img");
image1.src = img1;
image1.alt = "Margherita Pizza";
div1.appendChild(h31);
div1.appendChild(image1);
h31.textContent = "Margherita Pizza";

const div2 = document.createElement("div");
const h32 = document.createElement("h3");
const image2 = document.createElement("img");
image2.src = img2;
image2.alt = "Chicken Alfredo";
div2.appendChild(h32);
div2.appendChild(image2);
h32.textContent = "Chicken Alfredo";

const div3 = document.createElement("div");
const h33 = document.createElement("h3");
const image3 = document.createElement("img");
image3.src = img3;
image3.alt = "Caesar Salad";
div3.appendChild(h33);
div3.appendChild(image3);
h33.textContent = "Caesar Salad";


const div4 = document.createElement("div");
const h34 = document.createElement("h3");
const image4 = document.createElement("img");
image4.src = img4;
image4.alt = "Grilled Salmon";
div4.appendChild(h34);
div4.appendChild(image4);
h34.textContent = "Grilled Salmon";

const div5 = document.createElement("div");
const h35 = document.createElement("h3");
const image5 = document.createElement("img");
image5.src = img5;
image5.alt = "Cheeseburger";
div5.appendChild(h35);
div5.appendChild(image5);
h35.textContent = "Cheeseburger";

const div6 = document.createElement("div");
const h36 = document.createElement("h3");
const image6 = document.createElement("img");
image6.src = img6;
image6.alt = "Beef Stroganoff";
div6.appendChild(h36);
div6.appendChild(image6);
h36.textContent = "Beef Stroganoff";


const div7 = document.createElement("div");
const h37 = document.createElement("h3");
const image7 = document.createElement("img");
image7.src = img7;
image7.alt = "Burrito";
div7.appendChild(h37);
div7.appendChild(image7);
h31.textContent = "Burrito";

const div8 = document.createElement("div");
const h38 = document.createElement("h3");
const image8 = document.createElement("img");
image8.src = img8;
image8.alt = "hamburger";
div8.appendChild(h38);
div8.appendChild(image8);
h38.textContent = "hamburger";


const div9 = document.createElement("div");
const h39 = document.createElement("h3");
const image9 = document.createElement("img");
image9.src = img9;
image9.alt = "lasagna";
div9.appendChild(h39);
div9.appendChild(image9);
h39.textContent = "lasagna";


const div10 = document.createElement("div");
const h310 = document.createElement("h3");
const image10 = document.createElement("img");
image10.src = img10;
image10.alt = "Pad Thai";
div10.appendChild(h310);
div10.appendChild(image10);
h310.textContent = "Pad Thai";


const div11 = document.createElement("div");
const h311 = document.createElement("h3");
const image11 = document.createElement("img");
image11.src = img11;
image11.alt = "paella";
div11.appendChild(h311);
div11.appendChild(image11);
h311.textContent = "paella";


const div12 = document.createElement("div");
const h312 = document.createElement("h3");
const image12 = document.createElement("img");
image12.src = img12;
image12.alt = "Risotto";
div12.appendChild(h312);
div12.appendChild(image12);
h312.textContent = "Risotto";


const div13 = document.createElement("div");
const h313 = document.createElement("h3");
const image13 = document.createElement("img");
image13.src = img13;
image13.alt = "Spaghetti Carbonara";
div13.appendChild(h313);
div13.appendChild(image13);
h313.textContent = "Spaghetti Carbonara";


const div14 = document.createElement("div");
const h314 = document.createElement("h3");
const image14 = document.createElement("img");
image14.src = img14;
image14.alt = "sushi";
div14.appendChild(h314);
div14.appendChild(image14);
h314.textContent = "sushi";


const div15 = document.createElement("div");
const h315 = document.createElement("h3");
const image15 = document.createElement("img");
image15.src = img15;
image15.alt = "tacos";
div15.appendChild(h315);
div15.appendChild(image15);
h315.textContent = "tacos";


export function addMenuContent(){
    const menuContent = document.querySelector("#content");
    menuContent.replaceChildren();
    menuContent.classList.remove("homePage");
    menuContent.classList.remove("about");
    menuContent.classList.add("menu");
    menuContent.appendChild(div1);
    menuContent.appendChild(div2);
    menuContent.appendChild(div3);
    menuContent.appendChild(div4);
    menuContent.appendChild(div5);
    menuContent.appendChild(div6);
    menuContent.appendChild(div7);
    menuContent.appendChild(div8);
    menuContent.appendChild(div9);
    menuContent.appendChild(div10);
    menuContent.appendChild(div11);
    menuContent.appendChild(div12);
    menuContent.appendChild(div13);
    menuContent.appendChild(div14);
    menuContent.appendChild(div15);
}


