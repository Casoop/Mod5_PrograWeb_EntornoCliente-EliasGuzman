//elegir.js - Elegir un taller en la tabla

/*1) Crear casa-tomillo/js/elegir.js y enlazarlo al final de cursos.html.
2) Crear el párrafo con createElement y agregarlo a #calendario.
3) Con querySelectorAll, las filas del tbody; con forEach, a cada una un mouseover y un click.
4) El nivel está en el <th> de la fila; el precio, en su último hijo (lastElementChild).
5) Captura y commit.*/

const seccionCalendario = document.getElementById("calendario");
const filasCalendario = document.querySelectorAll("tbody tr");

const mensajeCalendario = document.createElement("p"); //crea un parrafo
seccionCalendario.append(mensajeCalendario);

filasCalendario.forEach((f) => {
  const nivelCalendario = f.querySelector("th");

  f.addEventListener("mouseover", () => {
    mensajeCalendario.textContent = `Nivel: ${nivelCalendario.textContent}`;
  });

  f.addEventListener("click", () => {
    mensajeCalendario.textContent = `Elegido: ${nivelCalendario.textContent} · ₡${f.lastElementChild.textContent}`;
  });
});
