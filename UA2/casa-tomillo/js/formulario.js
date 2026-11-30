//formulario.js
/*1) Crear casa-tomillo/js/formulario.js y enlazarlo al final de contacto.html.
2) Mostrar cuántas opciones de nivel hay y el value de cada una.
3) Cuántos <input> hay en la página.
4) Cuántos talleres tiene la lista (sin la primera opción «Seleccione…») y el nombre del primero.
*/

//nodos
const opcionesNivel = document.getElementsByName("nivel");
const cantidadInputs = document.getElementsByTagName("input");
const talleresEnLista = document.querySelectorAll("#taller option");

//SALIDA consola
console.log(`Opciones de nivel: ${opcionesNivel.length}`);
for (const c of opcionesNivel) {
  console.log(`value de una opción: ${c.value}`);
}
console.log(`Campos <input> en la página: ${cantidadInputs.length}`);
console.log(`Talleres en la lista: ${talleresEnLista.length - 1}`);
console.log(`Primer taller: ${talleresEnLista[1].textContent}`);
