//! R2 · CLASE REGISTRO
//! Este archivo modela una cita individual y concentra las reglas de negocio.
//! Se carga antes de app.js para que la clase Registro exista cuando app.js la utilice.

//! R2 · Constantes: valores centrales del negocio; así evitamos repetir números
//! mágicos en varios métodos y podemos cambiar una regla en un solo lugar.
const PRECIO_EXTRA = 1000;          //! R2: costo del aromatizante en colones.
const CANTIDAD_DESCUENTO = 3;      //! R2: cantidad mínima que activa el descuento.
const PORCENTAJE_DESCUENTO = 10;   //! R2: porcentaje aplicado al subtotal.

//! R2 · class Registro: plantilla para construir objetos que representan citas.
class Registro {
  //! R2 · constructor: recibe los datos necesarios para crear una cita.
  constructor(cliente, item, cantidad, extra, fecha) {
    //! R2: trim elimina espacios al inicio y al final del nombre.
    this.cliente = cliente.trim();

    //! R2: item conserva el objeto del servicio proveniente del JSON.
    this.item = item;

    //! R2: Number convierte el valor del input (que normalmente es texto) a número.
    this.cantidad = Number(cantidad);

    //! R2: Boolean deja guardado un valor verdadero/falso para el extra.
    this.extra = Boolean(extra);

    //! R2: si la cita ya tenía fecha (por ejemplo, al recuperar localStorage),
    //! se conserva; si es nueva, se genera la fecha y hora actuales en formato ISO.
    this.fecha = fecha || new Date().toISOString();
  }

  //! R2 · subtotal(): multiplica el precio unitario por la cantidad solicitada.
  subtotal() {
    return this.item.precio * this.cantidad;
  }

  //! R2 · descuento(): aplica el 10 % solo cuando la cantidad es 3 o más.
  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      //! R2: Math.round redondea el resultado al colón más cercano.
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }

    //! R2: cuando no se alcanza la cantidad mínima, no hay descuento.
    return 0;
  }

  //! R2 · total(): resta el descuento y suma el aromatizante cuando fue marcado.
  total() {
    const costoExtra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + costoExtra;
  }

  //! R2 · resumen(): crea el texto solicitado para mostrar la cita en el historial.
  resumen() {
    const totalFormateado = this.total().toLocaleString("es-CR");
    const fechaFormateada = new Date(this.fecha).toLocaleDateString("es-CR");

    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${totalFormateado} · ${fechaFormateada}`;
  }
}
