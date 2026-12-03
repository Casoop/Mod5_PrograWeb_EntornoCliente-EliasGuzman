//cotizador.js - estimado en vivo y el boton de envio
//Parte A. Estimado en vivo

//recargos por lugar como objeto
const recargos = { estudio: 0, exteriores: 10000, domicilio: 15000 };
//los tres radios del grupo
const radiosLugar = document.getElementsByName("lugar");
//Creamos un parrafo nuevo
const estimado = document.createElement("p");
estimado.className = "estimado";
//agrega el grupo de opciones
document.querySelector(".grupo-opciones").append(estimado);
//devuelve el value del radio marcado
function lugarElegido() {
  for (const r of radiosLugar) {
    //recorre y verifica la opcion marcada
    if (r.checked) {
      return r.value;
    }
  }
  return "";
}

//calculos del estimado (precios del tipo + recargo del lugar)
function calcularEstimado() {
  const base = preciosTipo[tipoSesion.value];
  const lugar = lugarElegido();
  if (base === undefined || lugar === "") {
    estimado.textContent = "Elija el tipo y el lugar para ver el estimado";
    return;
  }
  const totalE = base + recargos[lugar];
  estimado.textContent = `Estimado: ¢${totalE.toLocaleString("es-CR")}`;
  console.log(`Estimado: ${tipoSesion} + ${lugar} = ${totalE}`);
}
tipoSesion.addEventListener("change", calcularEstimado);
radiosLugar.forEach((r) => r.addEventListener("change", calcularEstimado));
calcularEstimado();

//PARTE B: Enviar solo con la casilla acepto... marcada
const casillaAcepto = document.getElementById("acepto");
//encender el boton
const botonEnviar = document.querySelector("#solicitud button[type=submit]");

function actualizarEnvio() {
  //apaga o enciende dependiendo del disable
  botonEnviar.disabled = !casillaAcepto.checked;
  console.log(`Enviar habilitado: ${!botonEnviar.disabled}`);
}
//revisa cada cambio y lo actualiza
casillaAcepto.addEventListener("change", actualizarEnvio);
actualizarEnvio();

//reset para limpiar el formulario
formulario.addEventListener("reset", () => {
  botonEnviar.disabled = true;

  estimado.textContent = "Elija el tipo y el lugar para ver el estimado.";
});
