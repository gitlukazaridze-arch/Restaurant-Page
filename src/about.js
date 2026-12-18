import "./about.css"

const aboutContent = document.querySelector("#content");
const hdr = document.createElement("h1");
hdr.textContent  = "About Us";
const p1 = document.createElement("p");
p1.textContent = "Welcome to The Golden Fork, a restaurant built around great food, fresh ingredients, and unforgettable experiences. Our goal is simple: to bring people together through delicious meals and a welcoming atmosphere.";
const p2 = document.createElement("p");
p2.textContent = "Founded in 2018, The Golden Fork ";
const str = document.createElement("strong");
str.textContent = "Golden Fork";
p2.appendChild(str);
p2.textContent +=  "started as a small family-owned restaurant with a passion for cooking. Over the years, we have grown into a favorite destination for people looking for quality food and friendly service."; 
const p3 = document.createElement("p");
p3.textContent = "Our menu offers a variety of dishes inspired by cuisines from around the world. From traditional Italian pasta to delicious Asian specialties and classic burgers, there is something for everyone to enjoy.";
const p4 = document.createElement("p");
p4.textContent = "We believe that great food starts with great ingredients. That's why we carefully select fresh, high-quality products and prepare every dish with attention and care. We want every visit to feel special, whether you're joining us for a quick lunch or a dinner with friends.";
const p5 = document.createElement("p");
p5.textContent = "At The Golden Fork, we see every meal as an opportunity to create memories. We invite you to visit us, explore our menu, and become part of our growing community. We look forward to welcoming you!";

export function addAboutContent(){
    aboutContent.replaceChildren();
    aboutContent.classList.remove("menu");
    aboutContent.classList.remove("homePage");
    aboutContent.classList.add("about");
    aboutContent.appendChild(hdr);
    aboutContent.appendChild(p1);
    aboutContent.appendChild(p2);
    aboutContent.appendChild(p3);
    aboutContent.appendChild(p4);
    aboutContent.appendChild(p5);
}