// registro.js - Clase Registro: una cita del Lavacar Espuma Tica

// Reglas del negocio
const PRECIO_EXTRA = 1000;          // aromatizante
const CANTIDAD_DESCUENTO = 3;      // desde 3 servicios hay descuento
const PORCENTAJE_DESCUENTO = 10;   // 10 % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    this.item = item;                   // el servicio elegido (del JSON)
    this.cantidad = Number(cantidad);
    this.extra = extra;                 // true si marcó el aromatizante
    this.fecha = fecha || new Date().toISOString();
  }

  // Precio por cantidad
  subtotal() {
    return this.item.precio * this.cantidad;
  }

  // Descuento solo si llega a la cantidad mínima
  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }
    return 0;
  }

  // Total a pagar
  total() {
    const extra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + extra;
  }

  // Texto que se muestra en la lista de citas
  resumen() {
    const dia = new Date(this.fecha).toLocaleDateString("es-CR");
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre}` +
      ` · ₡${this.total().toLocaleString("es-CR")} · ${dia}`;
  }
}
