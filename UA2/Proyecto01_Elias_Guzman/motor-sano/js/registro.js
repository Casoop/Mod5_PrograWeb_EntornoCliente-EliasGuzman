// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 5000;          // Lavado del vehículo
const CANTIDAD_DESCUENTO = 2;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 8;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    // Guarde los cinco datos en this. Pistas:
    // cantidad llega como texto → Number(cantidad)
    // fecha: si no viene, new Date().toISOString()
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
