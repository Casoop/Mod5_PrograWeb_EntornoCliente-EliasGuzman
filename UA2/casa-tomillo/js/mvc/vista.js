//vista.js - VISTA: Muesta los datos (por ahora en consola)

//nodos
const estadoGrupo = document.getElementById("estado-grupo");

const avisoGrupo = document.getElementById("aviso-grupo");

class VistaGrupo {
  //la clase de la vista, no tiene constructor porque no necesita guardar datos propios, JV le pone uno vacio.
  mostrar(grupo) {
    //Nodos en vistaGrupo
    const listaGrupo = document.getElementById("lista-grupo"); //apunta al <ul> de section id="grupo" en contacto.html

    //vaciado del contenedor listaGrupo, para no repetir reservas al actualizar
    listaGrupo.innerHTML = "";

    //OBSOLETO: console.log(`${grupo.taller} · ${grupo.ocupados()} de 8`); //se imprime en la consola
    estadoGrupo.textContent = `${grupo.taller} · ${grupo.ocupados()} de 8`; //Se imprime en la página

    grupo.lista.forEach((l) => {
      //OBSOLETO: //l: se refiere al objeto dentro del vector
      //OBSOLETO: console.log(`- ${l.nombre}: ${l.personas}`); //se imprime en la consola

      //como funciona el li dentro del ul, aprovechando el forEach
      const li = document.createElement("li"); //en cada iteración del ciclo se crea un elemento li
      li.innerHTML = `${l.nombre}: <strong>${l.personas}</strong>`; //se le injecta el texto con el formato y datos deseados
      listaGrupo.append(li); //se añade como apendice al final de listaGrupo
      //tanto l.nombre como l.personas son propiedades de cada inscripción, la vista solo se encarga de leer los datos, no de cambiarlos
    });
  }
  error(texto) {
    console.error(texto); //mensaje en rojo que aparecera si el modelo no acepta la inscripción
    avisoGrupo.textContent = `${texto}`; //Se imprime en la página
  }
}

//Nota para el futuro: aca no se usa this. , sino grupo. ya que como tal VistaGrupo no cuenta con datos propios sino que los trae desde grupo (donde de hecho si serviria poner this. ya que son los datos dentro de esa clase), por lo cual grupo. indicamos su procedencia
