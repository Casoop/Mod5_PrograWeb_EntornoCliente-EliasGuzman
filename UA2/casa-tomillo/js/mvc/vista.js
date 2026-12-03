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

    //S13 toggle
    const lleno = grupo.ocupados() >= 8; // Compara ocupados contra el límite (8): guarda true si ya se llenó, false si aún queda cupo
    estadoGrupo.classList.toggle("grupo-lleno", lleno); //si la condicion es verdadera la clase se cambia a grupo-lleno, Si lleno es true (8 de 8), pone la clase terracota; si es false, la quita
    estadoGrupo.classList.toggle("grupo-abierto", !lleno); //si la condicion es falsa la clase se cambia a grupo-abierto, El operador ! invierte el booleano: si lleno es false (!false = true), pone la clase verde; si se llena, la quita

    grupo.lista.forEach((l) => {
      //OBSOLETO: console.log(`- ${l.nombre}: ${l.personas}`); //se imprime en la consola

      //como funciona el li dentro del ul, aprovechando el forEach
      const li = document.createElement("li"); //en cada iteración del ciclo se crea un elemento li
      //l: se refiere al objeto dentro del vector
      li.innerHTML = `${l.nombre}: <strong>${l.personas}</strong>`; //se le injecta el texto con el formato y datos deseados
      listaGrupo.append(li); //se añade como apendice al final de listaGrupo
      //tanto l.nombre como l.personas son propiedades de cada inscripción, la vista solo se encarga de leer los datos, no de cambiarlos
    });
  }
  error(texto) {
    //permite imprimir el error en la cosola
    console.error(texto); //mensaje en rojo que aparecera si el modelo no acepta la inscripción
    avisoGrupo.textContent = `${texto}`; //Se imprime en la página

    //S13 estilo por clase
    avisoGrupo.classList.add("aviso-error");
  }

  //S13 llama al controlador para borrar el aviso si la reserva fue valida
  limpiarAviso() {
    //deja el mensaje vacio
    avisoGrupo.textContent = "";
    //remueve la clase aplicada
    avisoGrupo.classList.remove("aviso-error");
  }
}

//Nota para el futuro: aca no se usa this. , sino grupo. ya que como tal VistaGrupo no cuenta con datos propios sino que los trae desde grupo (donde de hecho si serviria poner this. ya que son los datos dentro de esa clase), por lo cual grupo. indicamos su procedencia
