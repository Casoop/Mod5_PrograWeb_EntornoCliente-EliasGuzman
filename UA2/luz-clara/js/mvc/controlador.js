//controlador.js - CONTROLADOR: recibe la accion y coordina

class ControladorReservas {
  constructor(modelo, vista) {
    //recibe los objetos.
    this.modelo = modelo; //guarda las dos partes en una propiedad
    this.vista = vista;
  }
  reservar(cliente, servicio, precio) {
    const nueva = new Reserva(cliente, servicio, precio); //crea una instacia y usa 1 clase modelo
    if (!this.modelo.agregar(nueva)) {
      //! no logico invierte el boleano
      this.vista.error(`Precio invalido para ${cliente}`);
      //S13 si no hubo error. validar la vista
    } else {
      //borrar aviso anterior
      this.vista.limpiarAviso();
    }
  }

  actualizar() {
    //usa las dos partes. toma los datos del modelo y se los entraga a la vista
    this.vista.mostrar(this.modelo.lista);
    this.vista.mostrarIngresos(this.modelo.ingresos());
  }

  //NUEVO S15 Guardar: el vector del modelo, con JSON
  //metodo guardar
  guardar() {
    //stringify para convertir el vector de objetos a texto
    const texto = JSON.stringify(this.modelo.lista);
    //guardar en localStorage
    localStorage.setItem("luzclara.reservas", texto);
    //cuantas claves se guardaron
    console.log(`Guardadas: ${this.modelo.lista.length} reservas`);
  }

  //Las nuevas guardadas remplazan a las del inicio
  //nuevo metodo
  cargar() {
    const texto = localStorage.getItem("luzclara.reservas");
    //validar por si no hay nada
    if (texto === null) return false; //nada todavia
    //tener objetos
    const datos = JSON.parse(texto);
    //vaciar el modelo para no duplicar datos
    this.modelo.lista = []; //vacia el MODELO
    datos.forEach((r) => this.reservar(r.cliente, r.servicio, r.precio));
    return true;
  }
}
