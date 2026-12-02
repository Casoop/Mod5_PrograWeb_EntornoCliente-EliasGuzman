//teclas.js - Tecla pulsada
/*1) Copiar index.html.
2) En teclas.js: todo dentro de DOMContentLoaded; un keydown en document que aumente un contador y escriba en los párrafos; un keyup que muestre en la consola la tecla soltada.
3) Pulsar a, Shift+B y Enter.*/

//Al tener el script en el head sin un defer el DOMContentLoaded le dice que si bien tiene que cargar el script al inicio, se debe esperar a que el html este leido al completo (esto no incluye ni las imagenes ni los estilos, de eso se encargaria window.addEventListener("load",....)
document.addEventListener("DOMContentLoaded", () => {
  const tecla = document.getElementById("tecla"); //se apunta al id tecla del html
  const contador = document.getElementById("contador"); //se apunta al id contador del html
  let pulsadas = 0; //variable que sirve para el contador

  //ya que no tiene ningun campo de texto asociado se usa document para capturar todas las teclas que se ingresan en la pagina, e se encarga de guardar la interacción (recuerda camara de seguridad)
  document.addEventListener("keydown", (e) => {
    pulsadas++; //al pulsar la tecla el contador aumenta en 1
    tecla.textContent = `Tecla: ${e.key} · código: ${e.code}`; //se actualiza el texto dentro del parrafo tecla, e.key muesta el caracter ingresado (puede verse afectado por shift o alt), e.code muesta el nombre real de la tecla (no importa si se presiona shift, con .code 2 siempre sera 2)
    contador.textContent = `Teclas pulsadas: ${pulsadas}`; //se encarga de actualizar el parrafo poniendo la cantidad que se encuentra almacenada en el contador
  });

  //segundo addEventListener de la pagina, este reacciona al momento de que la tecla pulsada se levanta
  document.addEventListener("keyup", (e) => {
    console.log(`Se soltó la tecla: ${e.key}`); //se realiza un mensaje en la consola donde por medio de .key se indica la tecla que se levanto (recuerda como es con .key si se puede ver afectada por shift o alt)
  });
});
