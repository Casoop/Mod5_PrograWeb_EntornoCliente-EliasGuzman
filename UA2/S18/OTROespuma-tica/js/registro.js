// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1000; // Aromatizante
const CANTIDAD_DESCUENTO = 3; // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10; // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    //? Guarde los cinco datos en this. Pistas:
    this.cliente = cliente;
    this.item = item;
    //? cantidad llega como texto → Number(cantidad)
    this.cantidad = Number(cantidad);
    this.extra = extra;
    //? fecha: si no viene, new Date().toISOString()
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    //? precio del item × cantidad
    return this.item.precio * this.cantidad;
  }

  descuento() {
    //? if: cantidad >= CANTIDAD_DESCUENTO →
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      //? subtotal × PORCENTAJE / 100 (redondeado)
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100);
    }

    //? si no, 0
    return 0;
  }

  total() {
    //? subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const costoExtra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + costoExtra;
  }

  resumen() {
    //? "cliente · cantidad × nombre · ₡total · fecha"
    const totalFormateado = this.total().toLocaleString("es-CR");
    //? Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const fechaFormateado = new Date(this.fecha).toLocaleDateString("es-CR");

    return `${this.cliente} . ${this.cantidad} x ${this.item.nombre} . ¢${totalFormateado} . ${fechaFormateado}`;
  }
}
