//inscribir.js
/*1) Crear casa-tomillo/js/inscribir.js y enlazarlo al final de contacto.html.
2) Evento submit con preventDefault.
3) Leer el nombre (con trim) y la cantidad de cupos (con Number). 4) Llamar a grupoPan.inscribir y grupoPan.actualizar; luego reset. 5) Evento input en la cantidad que muestre el valor en la consola.
6) Captura y commit.*/

//El <form> esta dentro de <section id="inscripcion">
const formulario = document.querySelector("#inscripcion form");
const campoCupos = document.getElementById("personas");

//submit se pulsa para enviar solicitud, colocar un parametro dentro de los parentesis es necesario para poder utilizar preventDefault
formulario.addEventListener("submit", (evento) => {
  //preventDefault permite cancelar el envio normal
  evento.preventDefault();
  //con getElementById busca nombre, con value lo ingresadado en el form y con trim() elimina los espacios sobreantes
  const cliente1 = document.getElementById("nombre").value.trim();
  //con .value se agarra la opcion digitada en personas, mientras que al estar dentro de los parentesis de number se pasa de texto (value siempre es texto) a un numero
  const cupos1 = Number(campoCupos.value);
  //utilizando la isntancia del controlador controlGrupo
  //se llama al metodo inscribir y se manda tanto el nombre como la cantidad de personas
  controlGrupo.inscribir(cliente1, cupos1);
  //redibuja la lista, el controlador entrega al modelo y el modelo a la vista
  controlGrupo.actualizar();
  //resetea el formulario limpiandolo
  formulario.reset();
});

campoCupos.addEventListener("input", () => {
  console.log(`Valor ingresado en cantidad de cupos: ${campoCupos.value}`);
});
