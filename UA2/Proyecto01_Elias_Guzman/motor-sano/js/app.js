// app.js - Taller Motor Sano (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
const botonUbicar = document.getElementById("ubicar"); //se añade para poder tener un nodo enlazado al boton "guardar mi ubicacion"

// ---------- Datos
const CLAVE_REGISTROS = "motor-sano.registros";
const CLAVE_UBICACION = "motor-sano.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  //? Pista: switch (categoria) {
  switch (categoria) {
    //? case "revision": return "Revisión"; … default: … }
    case "revision":
      return "Revisión";

    case "frenos":
      return "Frenos";

    case "electrico":
      return "Eléctrico";

    default:
      return "Otros";
  }
  
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  //? a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  const elegidos = catalogo.filter((servicios) => 
    filtro.value === "todos" || servicios.categoria === filtro.value //el filter devuelve o todos los servicios o unicamente los que cumplan la condicion de tener el mismo valor que la categoria
  );
  //? b) destacado = catalogo.find(…) con x.destacado
  const destacado = catalogo.find((servicio) => servicio.destacado === true); //find se encarga de buscar la primera coincidencia dentro de servicio que cuente con la key destacado marcada como verdadera

  //? c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  listaCatalogo.innerHTML = ""; //se encarga de limpiar la lista cada que se llama a la funcion, se usa innerHTML ya que limpia completamente (textContent solo se encarga del texto plano)

  for (const servicio of elegidos) {
    //? crear un <li> con: nombre · categoría · precio
    const elemento = document.createElement("li");

    let texto = `${servicio.nombre} · ${nombreCategoria(servicio.categoria)} · ${colones(servicio.precio)}`;

    //? si NO está disponible: classList.add("agotado") y agregar " (agotado)"
    if (!servicio.disponible) { //en caso de que disponible de false
      elemento.classList.add("agotado"); //se le añade la clase agotado al elemento 
      texto += " (agotado)"; //se funtan las cadenas del texto y agotado
    }

    //? si es el destacado: classList.add("destacado") y prepend;
    if (destacado && servicio.codigo === destacado.codigo) {
      elemento.classList.add("destacado"); //se le añade la clase destacado al li
      elemento.textContent = texto; //al li de turno se le da como text content el te
      listaCatalogo.prepend(elemento); //se coloca al inicio del contenedor con prepend
    } else {
      //? si no, append
      elemento.textContent = texto;
      listaCatalogo.append(elemento); //se añade al final del contenedor
    }
  }
  
  //? d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  const disponibles = elegidos.filter((servicio) => servicio.disponible); //se filtran unicamente los servicios que cuente con la key disponible

  const suma = disponibles.reduce((acumulado, servicio) => acumulado + servicio.precio, 0);

  const  promedio = disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0; //ternario que verifica si la cantidad de disponibles es mayor a 0, si lo es el resultado de la suma se divide entre la cantidad de disponibles

  //? e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`; //se le da el formato de colones a promedio
}

function llenarSelect() {
  //? Por cada disponible: crear <option> con value = codigo
  selItem.innerHTML = ""; // se limpia el contenedor

  catalogo.filter((servicio) => servicio.disponible).forEach((servicio) => { //se filtran los servicios que cuenten con la key disponible, despues por cada uno de ellos:
    const opcion = document.createElement("option"); //se recrea un elemento option
    opcion.value = servicio.codigo; //se le da el value del codigo que viene desde el JSON
    //? y texto = nombre (precio)
    opcion.textContent = `${servicio.nombre} (${colones(servicio.precio)})`; //como textContent se le añade la plantilla
    selItem.append(opcion); //se añade al final del select
  });
}

//? ---------- 2. Formulario
function registroDelFormulario() {
  //? Buscar el item elegido con find (codigo === selItem.value)
  const itemElegido = catalogo.find((servicio) =>
    servicio.codigo === selItem.value
  );

  //? return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  return new Registro(cliente.value.trim(), itemElegido, cantidad.value, extra.checked);
}

function revisarFormulario() {
  //? nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreOk = cliente.value.trim().length >= 3; //recorta los estacios al inicio y al final "limpiando" el nombre de espacios extra, y tras ello verifica si es mayor o igual a 3
  const cantidadOk = Number(cantidad.value) >= 1; //pasa el valor guardado en cantidad a numeros y despues verifica si es mayor o igual a 1

  //? classList.toggle("error", …) en el nombre si escribió algo muy corto
  //cliente.classList.toggle("error", !nombreOk); //esta no sirve ya que sino siemre se mantiene activa la clase error
  cliente.classList.toggle("error", cliente.value.length > 0 && !nombreOk);

  //? enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(nombreOk && cantidadOk && selItem.value !== "");

  //? estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  estimado.textContent = `Total estimado: ${colones(registroDelFormulario() ? registroDelFormulario().total() : 0)}`;
}

//? Pista: addEventListener "input" en cliente y cantidad;
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
//? "change" en item, extra y filtro
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 3. Historial
function mostrarRegistros() {
  //? Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = ""; //se vacia lista resgistros
  registros.forEach((registro) => { //para aca elemento dentro de registro
    //ERROR: faltabla document antes de create element
    const elemento = document.createElement("li"); //se crea un elemento li
    elemento.textContent = registro.resumen(); //se llena con el texto ya formateado desde el metodo resumen
    listaRegistros.append(elemento); //se añade al final del contenedor con append
  })
}

function guardarRegistros() {
  //? localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  //? getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const texto = localStorage.getItem(CLAVE_REGISTROS);
  if (texto === null) return;
  registros = JSON.parse(texto).map((dato) =>
    new Registro(
      dato.cliente,
      dato.item,
      dato.cantidad,
      dato.extra,
      dato.fecha
    ));
}

//? Pista: evento "submit" del formulario: preventDefault, crear, push,
formulario.addEventListener("submit", (evento) => {
  //? guardar, mostrar, reset y revisarFormulario()
  evento.preventDefault(); //evita que el formulario realize su funcion normal lo que limpiaria la pagina

  const nuevoRegistro = registroDelFormulario();

  registros.push(nuevoRegistro); //se añade el formulario que se acaba de registrar, a los anteriormente registrados

  guardarRegistros(); //se llama al metodo guardar registros
  mostrarRegistros(); //se llama al metodo mostrar registros

  formulario.reset(); //se resetea el formulario

  revisarFormulario(); //se llama al metodo
})


//? ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {
  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR"); //se formatea la fecha con el formato utilizado en CR

  //? "Ubicación guardada: lat, lng · fecha"
  textoUbicacion.textContent = `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} · ${fechaFormateada}`;
}

//R7 - se añade lo faltante
botonUbicar.addEventListener("click", () => {
  //? Pista: click en #ubicar: revisar "geolocation" in navigator,
  if (!("geolocation" in navigator)) { //en caso de que el navegador no cuente con la capacidad de mostrar la ubicación
    textoUbicacion.textContent = "Este navegador no tiene geolocalización."; //se mostrara este mensaje en el sitio
    return;
  }
  //? getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
  navigator.geolocation.getCurrentPosition( //se solicita la ubicación al navegador
    (posicion) => {
      const ubicacion = {
        lat: Number(posicion.coords.latitude.toFixed(4)), //con to fixed 4 se limita a solo 4 decimales
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString() //se guarda la fecha con el formato ISO
      };
      //? setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));
      mostrarUbicacion(ubicacion); //se envia la ubicación a la función
    },
    (error) => { //en caso de fallar
      textoUbicacion.textContent = `No se pudo ubicar: ${error.message}`; //el texto pasar el mensaje de error
    }
  );
});

//? ---------- Inicio
//? a) Si hay ubicación guardada, mostrarla
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) { //en caso de tener
  mostrarUbicacion(JSON.parse(ubicacionGuardada)); //se envia la ubicación guardada a la funcion
}
//? b) cargarRegistros() y mostrarRegistros()
cargarRegistros();
mostrarRegistros();

//? c) fetch("data/servicios.json") → respuesta.json() →
fetch("data/servicios.json") //trae los datos desde servicios.json
  .then((respuesta) => respuesta.json())
  .then((datos) => { //data es (respuesta.json())
    //? catalogo = datos.servicios;
    catalogo = datos.servicios; //catalogo guarda unicamente los datos que tengan la key servicios
    //? mostrarCatalogo(); llenarSelect(); revisarFormulario();
    //se llaman las 3 funciones para enviar los datos desde aca
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  });
