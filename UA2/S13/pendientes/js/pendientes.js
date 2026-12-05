//Ejercicio 3 · Pendientes del día
/*1) Copiar index.html.
2) Escribir pendientes.css con la clase .hecha y una transición.
3) En pendientes.js: una función actualizarResumen que cuente las li.hecha; un clic en cada li hace toggle("hecha") y actualiza el resumen.
4) Captura y commit.*/

const tareas = document.querySelectorAll("#pendientes li"); //apunta al li dentro del id pendientes
const resumen = document.getElementById("resumen"); //apunta al id resumen

tareas.forEach((t) => {
  //para cada tarea dentro de tareas
  t.addEventListener("click", () => {
    //se añade un event listener en click
    t.classList.toggle("hecha"); //con toggle cada que se hace click se activa o desactiva la clase hecha

    const hechas = document.querySelectorAll("#pendientes li.hecha").length; //se cuenta cuantos li tienen la clase hecha sobre ellos
    actualizarResumen(hechas); //se llama a la funcion actualizar resumen
  });
});

function actualizarResumen(cantidad) {
  //NOTA para mi, no tengo que olvidar el poner function
  resumen.textContent = `Hechas: ${cantidad} de ${tareas.length}`; //se cambia el textContent del parrafo resumen, llamando a cantidad (la cantidad de li con la clase .hecha) y la cantidad de tareas
}

actualizarResumen(0); //se encarga de mostrar un 0 en caso de que no se tenga una tarea seleccionada
