//catalogo.js - catálogo de un JSON, con fetch y metodos de vectores
//select del filtro para leer el value y escuchar change
const filtro = document.getElementById("filtro");
const listCat = document.getElementById("lista-catalogo");
const resumenCat = document.getElementById("resumen-catalogo");

//vector vacío para llenarlo luego. guarda los servicios cuando vengan del json
let catalogo = [];
//dibuja los servicios disponibles de la categoria elegida
function mostrarCatalogo() {
  const elegidos = catalogo
    //solo los elegidos con filter
    .filter((s) => s.disponible) //solo disponibles
    .filter((s) => filtro.value === "todos" || s.categoria === filtro.value) //solo la categoria
    //ordenar por precio del mas barato al más caro
    .sort((a, b) => a.precio - b.precio); //de mayor a menor
  //limpiar la lista para no acumular al cambiar el filtro
  listCat.innerHTML = "";
  //crear un li por servicio
  elegidos.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = `${s.nombre} . ${s.precio.toLocaleString("es-CR")}`;
    listCat.append(li);
  });

  //reduce: suma de precios - promedio
  const suma = elegidos.reduce((total, s) => total + s.precio, 0);
  //promedio redondeado
  const promedio = Math.round(suma / elegidos.length);
  const prom = promedio.toLocaleString("es-CR");
  const n = elegidos.length;
  resumenCat.textContent = `${n} servicios . promedio ¢${prom}`;
  //id mostrados para comprobar por consola
  const ids = elegidos.map((s) => s.id).join(", ");
  console.log(`Filtro ${filtro.value}: ${ids}`);
}
//fetch: pide el archivo JSON; then: dice que hacer cuando llegue el JSON
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    //llenar el vector catalogo
    catalogo = datos.servicios; //el vector dentro del objeto
    console.log(`Servicios recibidos: ${catalogo.length}`);
    //llamada a la función
    mostrarCatalogo();
  });
//filtrar en vivo
filtro.addEventListener("change", mostrarCatalogo);
