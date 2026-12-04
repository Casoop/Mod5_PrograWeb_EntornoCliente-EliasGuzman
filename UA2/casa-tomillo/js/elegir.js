//elegir.js - Elegir un taller en la tabla

/*1) Crear casa-tomillo/js/elegir.js y enlazarlo al final de cursos.html.
2) Crear el párrafo con createElement y agregarlo a #calendario.
3) Con querySelectorAll, las filas del tbody; con forEach, a cada una un mouseover y un click.
4) El nivel está en el <th> de la fila; el precio, en su último hijo (lastElementChild).
5) Captura y commit.*/

const seccionCalendario = document.getElementById("calendario"); //con get elementById se apunta al id calendario
const filasCalendario = document.querySelectorAll("tbody tr"); //con queryselectorall busca y seleciona TODOS los table rows dentro del tbody

const mensajeCalendario = document.createElement("p"); //crea un parrafo
seccionCalendario.append(mensajeCalendario); //añade el parrafo al final del contenedor section con id calendario

//para cada fila de filasCalendario se realizara lo siguiente:
filasCalendario.forEach((f) => {
  const nivelCalendario = f.querySelector("th"); //dentro de la fila de turno se busca el th, solo hay uno por fila ese guarda el nivel

  //para la fila de turno se añade un addEventListener (mouseover), al colocarse encima, realizara lo siguiente:
  f.addEventListener("mouseover", () => {
    //el mensaje dentro del section cambiara, se utilizara textContent ya que sino no cambia el texto dentro del mismo
    //se imprime el nivel de esa fila, nota se pone textContent ya que se necesita el texto dentro de nivel calendario
    mensajeCalendario.textContent = `Nivel: ${nivelCalendario.textContent}`;

    //S13 - Ejercicio 2
    f.classList.add("encima"); //añade la clase encima si se cumple la condición
  });

  //S13 - Ejercicio 2
  f.addEventListener("mouseout", () => {
    f.classList.remove("encima"); //quita la clase encima si el mouse ya no se encuentra encima de la fila
  });

  //para la fila de turno se añade un addEventListener (click), clickear la fila, realizara lo siguiente:
  f.addEventListener("click", () => {
    //ademas de imprimir el nivel de esa fila, con lastElementChild.textContent se imprime el precio de la misma
    mensajeCalendario.textContent = `Elegido: ${nivelCalendario.textContent} · ₡${f.lastElementChild.textContent}`;

    //S13 - Ejercicio 2
    filasCalendario.forEach((f) => {
      //forEach secundario se encarga de recorrer nuevamente cada una de las filas y le quita la clase seleccionada antes de añadir la nueva
      f.classList.remove("seleccionada");
    });
    f.classList.add("seleccionada"); //añade la clase seleccionada unicamente a la fila clickeada

    // Busca todas las filas que quedaron con la clase seleccionada y cuenta cuántas son (.length)
    const lasSeleccionadas = document.querySelectorAll(
      "tbody tr.seleccionada",
    ).length;
    console.log(
      `Elegido: ${nivelCalendario.textContent} · filas seleccionadas: ${lasSeleccionadas}`,
    );
  });
});
