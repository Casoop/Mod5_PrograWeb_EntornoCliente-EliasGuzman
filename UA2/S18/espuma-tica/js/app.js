// app.js - Lavacar Espuma Tica

// Elementos de la página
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

// Datos
const CLAVE_REGISTROS = "espuma-tica.registros";
const CLAVE_UBICACION = "espuma-tica.ubicacion";
let catalogo = [];
let registros = [];

// Formato de colones
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// Nombre de cada categoría
function nombreCategoria(categoria) {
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

// Muestra el catálogo según el filtro
function mostrarCatalogo() {
  const elegidos = catalogo.filter((x) =>
    filtro.value === "todos" || x.categoria === filtro.value);
  const destacado = catalogo.find((x) => x.destacado);
  listaCatalogo.innerHTML = "";
  for (const x of elegidos) {
    const li = document.createElement("li");
    li.textContent = `${x.nombre} · ${nombreCategoria(x.categoria)}` +
      ` · ${colones(x.precio)}`;
    if (!x.disponible) {
      li.classList.add("agotado");
      li.textContent += " (agotado)";
    }
    if (x === destacado) {
      li.classList.add("destacado");
      listaCatalogo.prepend(li);      // el recomendado va de primero
    } else {
      listaCatalogo.append(li);
    }
  }
  // Resumen: cantidad de disponibles y promedio de precios
  const disponibles = elegidos.filter((x) => x.disponible);
  const suma = disponibles.reduce((s, x) => s + x.precio, 0);
  const promedio = disponibles.length > 0 ?
    Math.round(suma / disponibles.length) : 0;
  resumenCatalogo.textContent = `${disponibles.length} disponibles` +
    ` · promedio ${colones(promedio)}`;
}

// Llena el select con los servicios disponibles
function llenarSelect() {
  catalogo.filter((x) => x.disponible).forEach((x) => {
    const op = document.createElement("option");
    op.value = x.codigo;
    op.textContent = `${x.nombre} (${colones(x.precio)})`;
    selItem.append(op);
  });
}

// Crea una cita con los datos del formulario
function registroDelFormulario() {
  const item = catalogo.find((x) => x.codigo === selItem.value);
  return new Registro(cliente.value.trim(), item, cantidad.value,
    extra.checked);
}

// Valida el formulario y muestra el total estimado
function revisarFormulario() {
  const nombreOk = cliente.value.trim().length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;
  cliente.classList.toggle("error",
    cliente.value.length > 0 && !nombreOk);
  enviar.disabled = !(nombreOk && cantidadOk && selItem.value !== "");
  if (cantidadOk && selItem.value !== "") {
    estimado.textContent = "Total estimado: " +
      colones(registroDelFormulario().total());
  } else {
    estimado.textContent = "Total estimado: ₡0";
  }
}

cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);

// Muestra las citas registradas
function mostrarRegistros() {
  listaRegistros.innerHTML = "";
  registros.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r.resumen();
    listaRegistros.append(li);
  });
}

// Guarda las citas en localStorage
function guardarRegistros() {
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

// Recupera las citas guardadas
function cargarRegistros() {
  const texto = localStorage.getItem(CLAVE_REGISTROS);
  if (texto === null) return;
  registros = JSON.parse(texto).map((r) =>
    new Registro(r.cliente, r.item, r.cantidad, r.extra, r.fecha));
  console.log(`Registros recuperados: ${registros.length}`);
}

// Registrar una cita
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

// Muestra la ubicación guardada
function mostrarUbicacion(u) {
  textoUbicacion.textContent = `Ubicación guardada: ${u.lat}, ${u.lng}` +
    ` · ${new Date(u.fecha).toLocaleString("es-CR")}`;
}

// Guardar la ubicación de la persona
document.getElementById("ubicar").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no tiene geolocalización.";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const u = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(u));
      mostrarUbicacion(u);
    },
    (problema) => {
      textoUbicacion.textContent = `No se pudo ubicar: ${problema.message}`;
    }
  );
});

// Al abrir la página
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  mostrarUbicacion(JSON.parse(ubicacionGuardada));
}
cargarRegistros();
mostrarRegistros();

// Carga el catálogo desde el archivo JSON
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    catalogo = datos.servicios;
    console.log(`${datos.negocio}: ${catalogo.length} servicios`);
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  });
