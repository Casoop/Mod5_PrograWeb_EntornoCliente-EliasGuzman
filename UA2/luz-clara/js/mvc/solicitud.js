//solicitud.js - El formulario crea reservas (final de contacto.html)
//El <form> esta dentro de <section id="solicitud">
const formulario = document.querySelector("#solicitud form");
//la lista Tipo sesion por medio de un select se puede seleccionar el id="tipo"
const tipoSesion = document.getElementById("tipo");
//OBJETO que funciona como tabla de precios
const precioTipo = { retrato: 45000, producto: 30000, evento: 120000 };
//crea un texto de ayuda
const ayudaTipo = document.createElement("small");
//le coloca una clasepara que se visualice igual a las demas ayudas del formulario
ayudaTipo.className = "campo-ayuda";
//agregar al selector padre
tipoSesion.parentElement.append(ayudaTipo);
//callback
tipoSesion.addEventListener("change", () => {
  const precio1 = precioTipo[tipoSesion.value];
  if (precio1 === undefined) {
    ayudaTipo.textContent = ""; //sin el precio se borra la ayuda
    return;
  }
  ayudaTipo.textContent = `Desde ¢${precio1.toLocaleString("es-CR")}`;
});

//submit se pulsa para enviar solicitud
formulario.addEventListener("submit", (evento) => {
  //cancelar el envio normal
  evento.preventDefault();
  const cliente1 = document.getElementById("nombre").value.trim();
  //el value de la opcion elegida
  const tipo = tipoSesion.value;
  //texto de la opcion elegida
  const servicio = tipoSesion.selectedOptions[0].textContent;
  //regista la reserva reservas.reserva, llama al controlador y crea la reserva y se la pasa al modelo
  reservas.reservar(cliente1, servicio, precioTipo[tipo]);
  //redibuja la lista, el controlador entrega al modelo y el modelo a la vista
  reservas.actualizar();
  formulario.reset(); //limpia el formulario para a proxima solicitud
  //borrar la ayuda de precio
  ayudaTipo.textContent = "";
});
