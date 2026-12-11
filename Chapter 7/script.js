let div = document.querySelector("div");

let classAttr = div.getAttribute("class");
console.log(classAttr);


let para = document.querySelector("p");
let nameAttr = para.getAttribute("name");
console.log(nameAttr)


let stylePara = para.style
para.style.color = "red";
console.log(stylePara);

let head = document.createElement("h4");
head.innerText = "Haseeb";
head.style.color = "red";
div.append(head);


let btn = document.createElement("button")
btn.innerText  = "Click me";
btn.style.backgroundColor = "red";
btn.style.color = "white";

let body = document.querySelector("body");
body.prepend(btn);