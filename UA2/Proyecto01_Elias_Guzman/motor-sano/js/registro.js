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
    //? precio del item × cantidad
    return this.item.precio * this.cantidad; //toma el precio dentro del objeto item proveniente del JSON y lo multiplica por this.cantidad
  }

  descuento() {
    //? if: cantidad >= CANTIDAD_DESCUENTO →
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      //? subtotal × PORCENTAJE / 100 (redondeado)
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100); //se llama al metodo subtotal (este le devuelve el precio del item por la cantidad) y lo multiplica por la contante del porcentaje (8), lo divide entre 100 y con math round lo redondea
    } else {
      //? si no, 0
      return 0; //en caso de que no se cumpla la condicion anterior, el descuento sera de 0
    }
  }

  total() {
    //? subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const costoExtra = this.extra ? PRECIO_EXTRA : 0; //ternario, consulta si this.extra es verdadero, en caso de serlo costoExtra tendra el valor de 5000 (guardado en la constante) en caso contrario entra el valor de 0
    return this.subtotal() - this.descuento() + costoExtra; //llama a los metodos subtotal y descuento, con los datos enviados por ellos se hace una suma y tras eso se resta por costoExtra (5000 || 0)
  }

  resumen() {
    //? Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const totalFormateado = this.total().toLocaleString("es-CR"); //en esta constante se guarda el total enviado desde el metodo total y se convierte al formato usado en costa rica con toLocaleString
    const fechaFormateada = new Date(this.fecha).toLocaleDateString("es-CR"); //se toma la fecha que se envia desde el constructor y se le da el formato utilizado en costa rica
    //? "cliente · cantidad × nombre · ₡total · fecha"
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${totalFormateado} · ${fechaFormateada}`; //de donde sale nombre, viene desde el JSON, se busca dentro de item el nombre
  }
}
