// favoritas.js - Marcar las obras favoritas con clases (final de galeria.html)
//Mosaico tien 10 obras
const figuras = document.querySelectorAll("#mosaico .pieza");

//explorar las categorias
const zonaCategorias = document.getElementById("categorias");
//boton nuevo
const botonFav = document.createElement("button");
//tipo de boton
botonFav.type = "button";
//asigana dos clases
botonFav.className = "etiqueta boton-favoritas";
//texto del boton
botonFav.textContent = "Ver solo favoritas";
//lo pone en la pgina
zonaCategorias.append(botonFav);

//parrafo nuevo para contar cantidad de favoritas
const contadorFav = document.createElement("p");
contadorFav.className = "seccion-entrada";
//agregarlo
zonaCategorias.append(contadorFav);

//crear funcion favoritas lleve la cuenta
function contarFavoritas() {
  const n = document.querySelectorAll("#mosaico .pieza.favorita").length;
  contadorFav.textContent = `Favoritas: ${n} de ${figuras.length}`;
  console.log(`Favoritas: ${n}`);
}

// por clic agregamos y quitamos favoritas
figuras.forEach((f) => {
  f.addEventListener("click", () => {
    //marcar y desmaracar favoritas
    f.classList.toggle("favorita");
    contarFavoritas();
  });
});

//boton que pone o quita favoritas
botonFav.addEventListener("click", () => {
  const mosaicoFav = document.getElementById("mosaico");
  const activo = mosaicoFav.classList.toggle("solo-favoritas");
  botonFav.classList.toggle("activo", activo);
  //texto del boton
  botonFav.textContent = activo ? "Ver todas" : "Ver solo favoritas";
  console.log(`Solo favoritas: ${activo}`);
});
contarFavoritas();
