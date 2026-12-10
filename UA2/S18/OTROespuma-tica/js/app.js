//! R1–R9 · APLICACIÓN PRINCIPAL DE LAVACAR ESPUMA TICA
//! Este archivo conecta el HTML con los datos, las reglas de Registro,
//! el almacenamiento del navegador y la geolocalización.

//! R3–R8 · Elementos del DOM: obtenemos una referencia a cada control HTML.
//! Se guardan en constantes para reutilizarlos sin volver a buscarlos.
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
const botonUbicar = document.getElementById("ubicar");

//! R6 y R8 · Claves de localStorage: identificadores exactos para guardar y recuperar.
const CLAVE_REGISTROS = "espuma-tica.registros";
const CLAVE_UBICACION = "espuma-tica.ubicacion";

//! R3 y R6 · Estado de la aplicación: los datos se cargan desde JSON y localStorage.
let catalogo = [];
let registros = [];

//! R2–R5 · colones(): convierte una cantidad numérica a una cadena con formato local.
const colones = (numero) => `₡${Number(numero).toLocaleString("es-CR")}`;

//! R3 · nombreCategoria(): switch convierte los códigos internos del JSON
//! en nombres comprensibles para mostrar en la página.
function nombreCategoria(categoria) {
  switch (categoria) {
    case "lavado":
      return "Lavado";
    case "encerado":
      return "Encerado";
    case "interior":
      return "Interiores";
    default:
      return "Otra categoría";
  }
}

//! R3 y R4 · mostrarCatalogo(): filtra, crea y muestra los elementos del catálogo,
//! destaca el servicio recomendado y calcula el resumen de disponibilidad.
function mostrarCatalogo() {
  //! R4: filter devuelve todos los servicios o únicamente los de la categoría elegida.
  const elegidos = catalogo.filter((servicio) =>
    filtro.value === "todos" || servicio.categoria === filtro.value
  );

  //! R3: find busca el primer servicio marcado como destacado en el catálogo completo.
  const destacado = catalogo.find((servicio) => servicio.destacado === true);

  //! R3: vaciamos el contenido anterior para no duplicar elementos al cambiar el filtro.
  listaCatalogo.innerHTML = "";

  //! R3: for...of recorre cada servicio que pasó el filtro.
  for (const servicio of elegidos) {
    //! R3: createElement crea un elemento <li> real que agregaremos al DOM.
    const elemento = document.createElement("li");

    //! R3: textContent inserta texto sin interpretarlo como HTML.
    let texto = `${servicio.nombre} · ${nombreCategoria(servicio.categoria)} · ${colones(servicio.precio)}`;

    //! R3: los servicios no disponibles se identifican visualmente y con texto.
    if (!servicio.disponible) {
      elemento.classList.add("agotado");
      texto += " (agotado)";
    }

    //! R3: el recomendado recibe la clase destacado y la etiqueta solicitada.
    if (destacado && servicio.codigo === destacado.codigo) {
      elemento.classList.add("destacado");
      texto += " ★ Recomendado";
      elemento.textContent = texto;
      //! R3: prepend lo coloca al inicio de la lista.
      listaCatalogo.prepend(elemento);
    } else {
      elemento.textContent = texto;
      //! R3: append agrega los demás servicios al final.
      listaCatalogo.append(elemento);
    }
  }

  //! R4: solo se cuentan los servicios disponibles dentro de lo que se está mostrando.
  const disponibles = elegidos.filter((servicio) => servicio.disponible);

  //! R4: reduce suma los precios disponibles; el 0 es el valor inicial del acumulador.
  const suma = disponibles.reduce((acumulado, servicio) =>
    acumulado + servicio.precio, 0
  );

  //! R4: evita dividir entre cero; si no hay disponibles, el promedio será 0.
  const promedio = disponibles.length > 0
    ? Math.round(suma / disponibles.length)
    : 0;

  //! R4: actualizamos el resumen visible del catálogo.
  resumenCatalogo.textContent =
    `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

//! R5 · llenarSelect(): crea una opción por cada servicio disponible.
function llenarSelect() {
  //! R5: limpiamos el select para evitar opciones duplicadas.
  selItem.innerHTML = "";

  //! R5: se ignoran los servicios agotados porque no se pueden reservar.
  const disponibles = catalogo.filter((servicio) => servicio.disponible);

  for (const servicio of disponibles) {
    const opcion = document.createElement("option");

    //! R5: el value guarda el código, que permite encontrar el objeto original.
    opcion.value = servicio.codigo;

    //! R5: el texto muestra el nombre y el precio en colones.
    opcion.textContent = `${servicio.nombre} (${colones(servicio.precio)})`;

    selItem.append(opcion);
  }
}

//! R5 · registroDelFormulario(): construye un objeto Registro con los valores actuales.
function registroDelFormulario() {
  //! R5: find localiza el servicio cuyo código coincide con el select.
  const itemElegido = catalogo.find((servicio) =>
    servicio.codigo === selItem.value
  );

  //! R5: si aún no hay servicio seleccionado, devolvemos null para evitar errores.
  if (!itemElegido) {
    return null;
  }

  //! R5: trim elimina espacios sobrantes del nombre antes de crear la cita.
  return new Registro(
    cliente.value.trim(),
    itemElegido,
    cantidad.value,
    extra.checked
  );
}

//! R5 · revisarFormulario(): valida el nombre y la cantidad, y actualiza el estimado.
function revisarFormulario() {
  //! R5: trim permite validar el nombre sin contar espacios al principio o final.
  const nombreLimpio = cliente.value.trim();

  //! R5: el nombre debe tener al menos 3 caracteres.
  const nombreOk = nombreLimpio.length >= 3;

  //! R5: Number transforma el input numérico a número para compararlo con 1.
  const cantidadOk = Number(cantidad.value) >= 1;

  //! R5: el campo se marca con la clase error si se escribió algo de menos de 3 letras.
  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk);

  //! R5: disabled bloquea el envío si el nombre o la cantidad no son válidos
  //! o si todavía no se ha cargado/seleccionado un servicio.
  enviar.disabled = !(nombreOk && cantidadOk && catalogo.length > 0 && selItem.value);

  //! R5: si existe un Registro válido para calcular, usamos su método total().
  const registro = registroDelFormulario();

  //! R5: cuando no hay servicio seleccionado, mostramos cero de forma segura.
  estimado.textContent = `Total estimado: ${colones(registro ? registro.total() : 0)}`;
}

//! R6 · mostrarRegistros(): dibuja en el historial todas las citas guardadas.
function mostrarRegistros() {
  listaRegistros.innerHTML = "";

  //! R6: for...of recorre los objetos Registro que están en memoria.
  for (const registro of registros) {
    const elemento = document.createElement("li");

    //! R6: resumen() ya devuelve el formato completo exigido por el documento.
    elemento.textContent = registro.resumen();

    listaRegistros.append(elemento);
  }
}

//! R6 · guardarRegistros(): convierte el vector de citas a JSON y lo guarda.
function guardarRegistros() {
  //! R6: localStorage solo almacena texto; JSON.stringify convierte el vector a texto JSON.
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

//! R6 · cargarRegistros(): recupera citas y reconstruye cada instancia de Registro.
function cargarRegistros() {
  //! R6: getItem devuelve null si la clave todavía no existe.
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);

  //! R6: si no hay datos previos, no hay nada que recuperar.
  if (datosGuardados === null) {
    registros = [];
    return;
  }

  try {
    //! R6: JSON.parse transforma el texto JSON guardado en un vector de objetos simples.
    const datos = JSON.parse(datosGuardados);

    //! R6: map recorre cada objeto y crea una instancia nueva de Registro.
    //! Es importante reconstruirlos porque JSON no conserva los métodos de una clase.
    registros = datos.map((dato) =>
      new Registro(
        dato.cliente,
        dato.item,
        dato.cantidad,
        dato.extra,
        dato.fecha
      )
    );
  } catch (error) {
    //! R6: si el contenido está dañado, evitamos que la aplicación deje de funcionar.
    console.error("No se pudieron recuperar las citas guardadas:", error);
    registros = [];
  }
}

//! R6 · Evento submit: evita recargar la página y registra la nueva cita.
formulario.addEventListener("submit", (evento) => {
  //! R6: preventDefault cancela el envío tradicional del formulario.
  evento.preventDefault();

  //! R5–R6: repetimos la validación antes de guardar para proteger los datos.
  revisarFormulario();
  if (enviar.disabled) {
    return;
  }

  //! R6: creamos el objeto con los valores actuales del formulario.
  const nuevoRegistro = registroDelFormulario();

  //! R6: push agrega la nueva cita al final del vector.
  registros.push(nuevoRegistro);

  //! R6: guardamos y actualizamos inmediatamente el historial visible.
  guardarRegistros();
  mostrarRegistros();

  //! R6: reset devuelve los controles a sus valores iniciales.
  formulario.reset();

  //! R6: tras limpiar el formulario, recalculamos el estado del botón y estimado.
  revisarFormulario();
});

//! R5 · Eventos input: se ejecutan mientras la persona escribe o cambia la cantidad.
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);

//! R5 · Eventos change: se ejecutan cuando cambia servicio, extra o filtro.
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);

//! R4 · change del filtro: redibuja catálogo y resumen al elegir una categoría.
filtro.addEventListener("change", mostrarCatalogo);

//! R8 · mostrarUbicacion(): presenta coordenadas y fecha/hora en formato local.
function mostrarUbicacion(ubicacion) {
  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR");

  textoUbicacion.textContent =
    `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} · ${fechaFormateada}`;
}

//! R8 · Evento click de geolocalización: solicita permiso y guarda coordenadas.
botonUbicar.addEventListener("click", () => {
  //! R8: comprobamos que el navegador tenga disponible la API de geolocalización.
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "La geolocalización no está disponible en este navegador.";
    return;
  }

  //! R8: getCurrentPosition solicita la ubicación; recibe función de éxito y de error.
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      //! R8: coords.latitude y coords.longitude contienen las coordenadas recibidas.
      //! toFixed(4) limita la presentación a cuatro decimales.
      const ubicacion = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString()
      };

      //! R8: stringify convierte el objeto a texto para poder guardarlo.
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));

      //! R8: mostramos el resultado recién guardado.
      mostrarUbicacion(ubicacion);
    },
    (error) => {
      //! R8: si la persona deniega el permiso o falla la lectura, mostramos el motivo.
      textoUbicacion.textContent = `No se pudo ubicar: ${error.message}`;
    }
  );
});

//! R8 · Recuperación de ubicación: si existe una ubicación previa, se muestra al abrir.
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);

if (ubicacionGuardada !== null) {
  try {
    mostrarUbicacion(JSON.parse(ubicacionGuardada));
  } catch (error) {
    console.error("No se pudo leer la ubicación guardada:", error);
    textoUbicacion.textContent = "La ubicación guardada no es válida.";
  }
}

//! R6 · Inicio del historial: recuperamos y mostramos las citas persistentes.
cargarRegistros();
mostrarRegistros();

//! R3 y R5 · fetch: solicita el JSON de servicios de forma asíncrona.
fetch("data/servicios.json")
  .then((respuesta) => {
    //! R3: response.ok permite detectar errores HTTP como 404.
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status} al cargar servicios.json`);
    }

    //! R3: json() convierte la respuesta HTTP en un objeto JavaScript.
    return respuesta.json();
  })
  .then((datos) => {
    //! R3: guardamos el vector servicios dentro del estado de la aplicación.
    catalogo = datos.servicios;

    //! R3–R5: una vez cargados los datos, mostramos catálogo, opciones y estimado.
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })
  .catch((error) => {
    //! R3: cualquier error de red o de formato se informa en consola y en la página.
    console.error("No se pudo cargar el catálogo:", error);
    resumenCatalogo.textContent = "No se pudo cargar el catálogo de servicios.";
    enviar.disabled = true;
  });
