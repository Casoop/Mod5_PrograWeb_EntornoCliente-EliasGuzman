//estados.js - Opciones que dependen del taller

/*1) Agregar el CSS de la S14 a casa-tomillo/css/interaccion.css.
2) Crear estados.js y enlazarlo al final de contacto.html.
3) Escribir la función revisarNivel con disabled y checked.
4) Llamarla en el change del select y al cargar.*/

const cocinaAvanzada = document.getElementById("avanzada"); //apunta al id avanzada
const selectorTaller = document.getElementById("taller"); //apunta al id taller

//talleresEnLista apunta al select dentro del id taller
selectorTaller.addEventListener("change", () => {
  //detecta los cambios en el selectorTaller
  revisarNivel(); //llama a la función revisarNivel
});

function revisarNivel() {
  cocinaAvanzada.disabled = selectorTaller.value === "cocina"; //un if acortado, en caso de que el value en selectorTaller sea igual a cocina, cocinaAvanzada tendra el estado de disabled

  if (cocinaAvanzada.disabled) {
    //si cocina avanzada tiene el estado de disabled
    cocinaAvanzada.checked = false; //se quita el check en, esto en caso
  }
  //return; //no es necesario aca
}

revisarNivel(); //llama a la funciona antes de
