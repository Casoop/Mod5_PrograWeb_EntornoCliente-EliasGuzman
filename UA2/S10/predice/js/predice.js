console.log(`${document.getElementById("titulo").textContent}`);
console.log(`${document.getElementsByClassName("plato").length}`);
console.log(`${document.querySelector(".plato").textContent}`);
console.log(`${document.querySelectorAll("li")[1].textContent}`);
console.log(`${document.getElementById("precio").parentElement.tagName}`);

const p = document.querySelector("p");
p.innerHTML = "Precio: <strong>₡5 000</strong>";

console.log(`${p.textContent}`);
console.log(`${document.getElementById("precio")}`);
