import img1 from "./margherita-pizza-with-cheese.jpg"
import img2 from "./Chicken Alfredo.jpg"
import img3 from "./Caesar Salad.jpg"
import img4 from "./Grilled Salmon.jpg"
import img5 from "./juicy-cheeseburger-rustic-wooden-board.jpg"
import img6 from "./Spaghetti-Carbonara.jpg"
import "./homePage.css"


const homeContent = document.querySelector("#content");
const para = document.createElement("p");
para.textContent = 
            `Welcome to our restaurant, where great food and good company come together! 
            Whether you're joining us for a relaxing lunch, a delicious dinner, or a special 
            occasion, we're here to make your experience memorable. Enjoy freshly prepared 
            dishes, a warm atmosphere, and friendly service. Come visit us and discover your 
            new favorite place to eat. We look forward to welcoming you!`;
const h1 = document.createElement("h1");
h1.textContent = "Popular Dishes";
const imagesClass = document.createElement("div");
imagesClass.classList.toggle("Images");
const div1 = document.createElement("div");
const img11 = document.createElement("img");
img11.src = img1;
img11.alt = "margherita pizza";
const div2 = document.createElement("div");
const img22 = document.createElement("img");
img22.src = img2;
img22.alt = "Chicken Alfredo";
const div3 = document.createElement("div");
const img33 = document.createElement("img");
img33.src = img3;
img33.alt = "Caesar Salad";
const div4 = document.createElement("div");
const img44 = document.createElement("img");
img44.src = img4;
img44.alt = "Grilled Salmon";
const div5 = document.createElement("div");
const img55 = document.createElement("img");
img55.src = img5;
img55.alt = "Cheeseburger";
const div6 = document.createElement("div");
const img66 = document.createElement("img");
img66.src = img6;
img66.alt = "Spaghetti Carbonara";

export function addHomeContent() {
    homeContent.replaceChildren();
    homeContent.classList.remove("about");
    homeContent.classList.remove("menu");
    homeContent.classList.add("homePage");
    div1.appendChild(img11);
    div2.appendChild(img22);
    div3.appendChild(img33);
    div4.appendChild(img44);
    div5.appendChild(img55);
    div6.appendChild(img66);
    imagesClass.appendChild(div1);
    imagesClass.appendChild(div2);
    imagesClass.appendChild(div3);
    imagesClass.appendChild(div4);
    imagesClass.appendChild(div5);
    imagesClass.appendChild(div6);
    homeContent.appendChild(para);
    homeContent.appendChild(h1);
    homeContent.appendChild(imagesClass);
}