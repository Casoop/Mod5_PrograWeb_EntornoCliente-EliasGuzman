//controlador.js - CONTROLADOR: recibe la accion y coordina
class ControladorGrupo {
  constructor(modelo, vista) {
    //recibe los objetos desde grupo.js (lineas 2 y 3 respectivamente)

    this.modelo = modelo;
    this.vista = vista; //guarda modelo y vista, como propiedades utilizando this. (recuerda, pueden existir muchos gatos llamados thomas, pero en tu casa solo hay un gato llamado thomas)
  }
  inscribir(nombre, personas) {
    const nueva = new Inscripcion(nombre, personas); //crea una instancia y usa una clase modelo (estos datos son enviados a Inscripcion dentro de modelo.js)
    if (!this.modelo.agregar(nueva)) {
      //el ! se refiere al no logico, por lo cual si desde la linea 23 llega un false se entra este if
      this.vista.error(`No hay cupo para ${nombre} (${personas})`); //envia el texto del error a la linea 12 de vista.js (esto es el (texo) del console.error)
    }
  }
  actualizar() {
    this.vista.mostrar(this.modelo.lista); //trae los datos desde el modelo y los envia a lista donde son utilizados en la linea 4
  }
}
