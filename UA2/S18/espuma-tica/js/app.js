// app.js - Lavacar Espuma Tica (ESQUELETO DE APOYO)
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

// ---------- Datos
const CLAVE_REGISTROS = "espuma-tica.registros";
const CLAVE_UBICACION = "espuma-tica.ubicacion";
let catalogo = []; // se llena con el JSON
let registros = []; // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  //   case "lavado": return "Lavado"; … default: … }
  switch (categoria) {
    case "lavado":
      return "Lavado";

    case "encerado":
      return "Encerado";

    case "interior":
      return "Interiores";

    default:
      return "Otra";
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  // b) destacado = catalogo.find(…) con x.destacado
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  //    crear un <li> con: nombre · categoría · precio
  //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
  //    si es el destacado: classList.add("destacado") y prepend;
  //    si no, append
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  // e) resumen: "N disponibles · promedio ₡X"
  const elegidos = catalogo.filter(
    (x) => filtro.value === "todos" || x.categoria === filtro.value,
  );
  //recomendado de primero
  const destacado = catalogo.find((x) => x.destacado);
  listaCatalogo.innerHTML = ""; //vaciar la lista
  //recorrido con for
  for (const x of elegidos) {
    const li = document.createElement("li");
    li.textContent =
      `${x.nombre} . ${nombreCategoria(x.categoria)}` +
      ` . ${colones(x.precio)}`;
    if (!x.disponible) {
      li.classList.add("agotado");
      li.textContent += " (agotado)";
    }
    if (x === destacado) {
      li.classList.add("destacado");
      listaCatalogo.prepend(li); // el destacado va de primero
    } else {
      listaCatalogo.append(li); //los demás se ordenan
    }
  }
  //solo disponibles
  const disponibles = elegidos.filter((x) => x.disponible);
  const suma = disponibles.reduce((s, x) => s + x.precio, 0);
  const promedio =
    disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;
  resumenCatalogo.textContent =
    `${disponibles.length} disponibles` + ` . promedio ${colones(promedio)}`;
}

function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  // y texto = nombre (precio)
  catalogo
    .filter((x) => x.disponible)
    .forEach((x) => {
      const op = document.createElement("option");
      op.value = x.codigo;
      op.textContent = `${x.nombre} (${colones(x.precio)})`;
      selItem.append(op);
    });
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  const item = catalogo.find((x) => x.codigo === selItem.value);
  return new Registro(
    cliente.value.trim(),
    item,
    cantidad.value,
    extra.checked,
  );
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  const nombreOk = cliente.value.trim().length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;
  cliente.classList.toggle("error", cliente.value.length > 0 && !nombreOk);
  enviar.disabled = !(nombreOk && cantidadOk && selItem !== "");
  if (cantidadOk && selItem.value !== "") {
    estimado.textContent =
      "Total estimado: " + colones(registroDelFormulario().total());
  } else {
    estimado.textContent = "Total estimado: ¢0";
  }
}
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";
  registros.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r.resumen();
    listaRegistros.append(li);
  });
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const texto = localStorage.getItem(CLAVE_REGISTROS);
  if (texto === null) return;
  registros = JSON.parse(texto).map(
    (r) => new Registro(r.cliente, r.item, r.cantidad, r.extra, r.fecha),
  );
  console.log(`Registros recuperados: ${registros.length}`);
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nuevo = registroDelFormulario();
  registros.push(nuevo);
  guardarRegistros();
  mostrarRegistros();
  console.log(`Registrado: ${nuevo.resumen()}`);
  formulario.reset();
  revisarFormulario();
});

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
  textoUbicacion.textContent =
    `Ubicación guardada: ${u.lat}, ${u.lng}` +
    ` . ${new Date(u.fecha).toLocaleString("es-CR")}`;
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.
document.getElementById("ubicar").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no tiene geolocalización.";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const u = {
        lat: Number(position.coords.latitude.toFixed(4)),
        lng: Number(position.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(u));
      mostrarUbicacion(u);
    },
    (problema) => {
      textoUbicacion.textContent = `No se pudo ubicar: ${problema.message}`;
    },
  );
});
// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/servicios.json") → respuesta.json() →
//    catalogo = datos.servicios;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada != null) {
  mostrarUbicacion(JSON.parse(ubicacionGuardada));
}
cargarRegistros();
mostrarRegistros();

fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    catalogo = datos.servicios;
    console.log(`${datos.negocio}: ${catalogo.length} servicios`);
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  });
