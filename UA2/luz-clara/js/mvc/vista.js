//vista.js - VISTA: Muesta los datos (por ahora en consola)
class VistaReservas {
  //recibe la lista de reservas del modelo y la escribe en el <ol>
  mostrar(lista) {
    //el <ol> id="lista-reservas" que se agregó en contacto.html
    const ol = document.getElementById("lista-reservas");
    //vaciar el ol para no repetir reservas
    ol.innerHTML = "";
    //r: cada reserva (objeto Reserva del modelo)
    lista.forEach((r) => {
      const li = document.createElement("li");
      //el texto: cliente y servicio de la reserva
      li.textContent = `${r.cliente} · ${r.servicio}`;
      //Lo agrega al final de <ol>
      ol.append(li);
    });
  }
  //Recibe el total de ingresos y los va a escribir en <p id="ingresos"">
  mostrarIngresos(monto) {
    const p = document.getElementById("ingresos");
    const m = monto.toLocaleString("es-CR");
    //innerHTML porque lleva la etiqueta <strong>
    p.innerHTML = `Ingresos: <strong>¢${m}</strong>`;
  }
  //error(texto): lo llama el CONTROLADOR en reservar() cuando el
  //MODELO rechaza la reserva (this.modelo.agregar devolvió false)
  error(texto) {
    const aviso = document.getElementById("aviso-reservas");
    //text content: solo texto, en la página
    aviso.textContent = texto;
    //pintar de rojo el mensaje de error
    aviso.classList.add("aviso-error"); //S13 estilo por clase
    //y tambien en rojo en la consola, para quien program
    console.error(texto);
  }
  //NUEVO (S13) lo llama el CONTROLADOR en reservar() si el modelo aceptó la reserva
  //metodo nuevo lo llama el controlador para borrar el aviso cuando la reserva es valida
  limpiarAviso() {
    const aviso = document.getElementById("aviso-reservas");
    aviso.textContent = "";
    //quita el rojo y deja el aspecto normal
    aviso.classList.remove("aviso-error");
  }
}
