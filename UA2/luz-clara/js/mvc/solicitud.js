// solicitud.js - El formulario crea reservas (final de contacto.html)

// El <form> que está dentro de <section id="solicitud">
const formulario = document.querySelector("#solicitud form");
// La lista «Tipo de sesión» (<select id="tipo">)
const tipoSesion = document.getElementById("tipo");
// Precio de cada tipo; los nombres son los value de las <option>
const preciosTipo = { retrato: 45000, producto: 30000, evento: 120000 };

// PARTE A · Texto de ayuda con el precio, debajo de la lista
const ayudaTipo = document.createElement("small");
// La clase CSS de los textos de ayuda del formulario
ayudaTipo.className = "campo-ayuda";
// Se agrega al padre del select (el <p class="campo">)
tipoSesion.parentElement.append(ayudaTipo);
// "change": la persona eligió otra opción de la lista
tipoSesion.addEventListener("change", () => {
  // Precio de la opción elegida (undefined si es «Seleccione…»)
  const precio1 = preciosTipo[tipoSesion.value];
  if (precio1 === undefined) {
    ayudaTipo.textContent = ""; // sin precio: se borra la ayuda
    return; // y termina el callback
  }
  ayudaTipo.textContent = `Desde ₡${precio1.toLocaleString("es-CR")}`;
});

// PARTE B · "submit": se pulsó «Enviar solicitud» (formulario válido)
formulario.addEventListener("submit", (evento) => {
  // Cancela el envío normal: la página NO se recarga
  evento.preventDefault();
  // El nombre escrito, sin espacios al inicio ni al final
  const cliente1 = document.getElementById("nombre").value.trim();
  // value de la opción (retrato…) y su texto visible (Retrato…)
  const tipo = tipoSesion.value;
  const servicio = tipoSesion.selectedOptions[0].textContent;
  // Se le pide al CONTROLADOR (S9) que reserve y que actualice la vista
  reservas.reservar(cliente1, servicio, preciosTipo[tipo]);
  reservas.actualizar();
  //(s15)guardar lo de controlador en localStorage
  reservas.guardar();
  // Deja el formulario vacío y borra la ayuda del precio
  formulario.reset();
  ayudaTipo.textContent = "";
});

//PARTE C:(S15) Al cargar la página recupere las reservas guardadas
if (reservas.cargar()) {
  reservas.actualizar(); //la VISTA muestra las guardadas
  console.log("Reservas recuperadas de localStorage");
}
