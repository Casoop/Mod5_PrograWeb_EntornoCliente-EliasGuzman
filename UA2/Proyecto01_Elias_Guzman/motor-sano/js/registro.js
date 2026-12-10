// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 5000;          // Lavado del vehículo
const CANTIDAD_DESCUENTO = 2;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 8;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    //? Guarde los cinco datos en this. Pistas:
    this.cliente = cliente.trim(); //trim() se encarga de eliminar los espacios "extra" tanto al inicio como al final del texto
    this.item = item; //es el objeto enviado desde el JSON
    //? cantidad llega como texto → Number(cantidad)
    this.cantidad = Number(cantidad); //al llegar como texto es necesario que cantidad sea convertida a numero para realizar operaciones con la misma
    this.extra = Boolean(extra); //bolean deja un valor verdadero o falso y lo guarda en this.extra
    //? fecha: si no viene, new Date().toISOString()
    this.fecha = fecha || new Date().toISOString(); //this.fecha puede contener 2 tipos de datos, la fecha guardada o en caso de no tener ninguna guarda la fecha actual en formato ISO (toISOString())
  }

  subtotal() {
    // precio del item × cantidad
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
  }
}
