//propuestas.js
/*1) Crear casa-tomillo/js/propuestas.js y enlazarlo en index.html debajo de app.js.
2) getElementById para la sección; getElementsByClassName para contar las tarjetas; querySelectorAll para mostrar los títulos; getElementsByTagName para contar los <p> de la sección.
3) innerHTML en el primer .tarjeta-dato. 4) createElement + append del aviso.
5) Captura y commit.*/

//nodos para la consola
const caja = document.getElementById("propuestas"); //busca el identificador propuestas en el documento
const tarjetas = document.getElementsByClassName("tarjeta"); //busca la clase tarjeta en el documento
const titulos = document.querySelectorAll(".tarjeta-titulo"); //busca en el documento todos los elementos que coincidan con .tarjeta-titulo
const p = caja.getElementsByTagName("p"); //delimitando la busqueda a caja busca todas las etiquetas p

//SALIDA consola
console.log(`Tarjetas en la página: ${tarjetas.length}`); //imprime la cantidad de elementos en tarjetas
titulos.forEach((t) => console.log(`Título: ${t.textContent}`)); //utilizando un for each imprime todos los titulos de tarjetas contenidos en .tarjeta-titulo, utilizando text content
console.log(`Párrafos en la sección: ${p.length}`);

//Nodos para la pagina
const primerDato = caja.querySelector(".tarjeta-dato"); //delimitando la busqueda a caja busca el primer elemento que coincida con .tarjeta-dato

//createElement + append para el aviso
const aviso = document.createElement("p"); //crea un parrafo llamado aviso
aviso.textContent = "Matrícula abierta: ¢10 000 por persona."; //se le añada contenido a aviso

//SALIDA pagina
primerDato.innerHTML = "4 sesiones · <strong>₡68 000</strong>"; // se cambia el texto dento de primerDato, añadiendo strongs a cada lado del precio
caja.append(aviso); //al final de caja se añade el parrafo contenido en aviso
