//vista.js - VISTA: Muesta los datos (por ahora en consola)
class VistaGrupo {
  //la clase de la vista, no tiene constructor porque no necesita guardar datos propios, JV le pone uno vacio.
  mostrar(grupo) {
    console.log(`${grupo.taller} · ${grupo.ocupados()} de 8`);
    grupo.lista.forEach((l) => {
      //l: se refiere al objeto dentro del vector
      console.log(`- ${l.nombre}: ${l.personas}`); //tanto l.nombre como l.personas son propiedades de cada inscripción, la vista solo se encarga de leer los datos, no de cambiarlos
    });
  }
  error(texto) {
    console.error(texto); //mensaje en rojo que aparecera si el modelo no acepta la inscripción
  }
}

//Nota para el futuro: aca no se usa this. , sino grupo. ya que como tal VistaGrupo no cuenta con datos propios sino que los trae desde grupo (donde de hecho si serviria poner this. ya que son los datos dentro de esa clase), por lo cual grupo. indicamos su procedencia
