//arbol.js -

/*1) Crear index.html (cópielo de abajo) y js/arbol.js.
2) En el bloque Clase 10 del README, dibuje el árbol de body.
3) En arbol.js, muestre cuántos hijos tiene body, el tagName de cada uno, cuántos hijos tiene la lista, el texto del primer <li> y el padre de la lista.
4) Compare con su dibujo.*/

const cuerpo = document.body;
const hijo = document.body.children; //hijos de body
const lista = document.querySelector("body ul"); //busca el primer ul dentro de body

console.log(`Hijos de <body>: ${cuerpo.children.length}`); //con length cuenta la cantidad de hijos

for (const hijo of cuerpo.children) {
  //para cada hijo de cuerpo:
  console.log(`Hijo de <body>: ${hijo.tagName}`); //imprima su tagName
}

console.log(`Talleres en la lista <ul>: ${lista.children.length}`); //con length cuenta la cantidad de hijos

console.log(`Primer taller: ${lista.firstElementChild.textContent}`); //muestra el contenido del primer hijo de lista

console.log(`Padre de <ul>: ${lista.parentElement.tagName}`); //muestra la etiqueta del padre de lista
