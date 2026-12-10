/* ====================================== S05 -> Conversión de datos ====================================== */

// Números (Math y Number)
console.log(Math.round(4.6));                  // Redondea al entero más cercano -> 5
console.log(Math.floor(4.6));                  // Redondea hacia abajo (piso) -> 4
console.log(Math.ceil(4.2));                   // Redondea hacia arriba (techo) -> 5
console.log(Math.max(45000, 75000, 38000));    // Devuelve el número mayor -> 75000
console.log(Math.min(45000, 75000, 38000));    // Devuelve el número menor -> 38000
console.log(Number.isInteger(2.75));           // Verifica si el valor es un entero -> false

// Textos (Cadenas y Plantillas)
const escrito = "  retrato familiar  ";
const servicio = escrito.trim();               // Quita los espacios extra al inicio y al final

console.log(escrito.length, servicio.length);  // Cuenta la cantidad de caracteres (sin paréntesis) -> 20 16
console.log(servicio.toUpperCase());           // Convierte todo el texto a mayúsculas -> "RETRATO FAMILIAR"
console.log(servicio.includes("familiar"));    // Comprueba si contiene esa palabra -> true
console.log(servicio.slice(0, 7));             // Extrae un fragmento (de la posición 0 a la 6) -> "retrato"
console.log(`Servicio: ${servicio}`);          // Inserta variables dentro de texto usando acentos graves ``

// Fechas (Date)
const hoy = new Date();                        // Obtiene la fecha y hora actual del sistema
console.log(hoy.getFullYear());                // Muestra el año de 4 dígitos (ej. 2026)
console.log(hoy.getMonth() + 1);               // Muestra el mes actual (se suma 1 porque empieza en 0)
console.log(hoy.getDate());                    // Muestra el día del mes (1 al 31)
console.log(hoy.toLocaleDateString("es-CR"));  // Formatea la fecha al estilo de Costa Rica (dd/mm/aaaa)

const sesion = new Date(2026, 11, 5);          // Crea una fecha específica: 5 de diciembre de 2026
console.log(sesion.toLocaleDateString("es-CR", { dateStyle: "full" })); // Muestra la fecha completa en palabras -> "sábado, 5 de diciembre de 2026"

// Formato de Moneda y Miles (Intl)
const precio = 45000;
console.log(precio.toLocaleString("es-CR"));   // Agrega separador de miles -> "45 000"

const opciones = { style: "currency", currency: "CRC" };
const colones = new Intl.NumberFormat("es-CR", opciones); // Configura el formato en colones

console.log(colones.format(precio));           // Formatea como moneda -> "₡45 000,00"
console.log(colones.format(75000 * 1.13));     // Calcula, redondea y formatea -> "₡84 750,00"

// Conversión de Datos (Texto ↔ Número)
// --- De Texto a Número ---
console.log(Number("45000.5"));                // Convierte todo el texto a número -> 45000.5
console.log(parseInt("45000.5"));              // Extrae solo la parte entera -> 45000
console.log(parseFloat("45000.5"));            // Extrae el número conservando decimales -> 45000.5
console.log(parseInt("3 fotos"));              // Lee el número hasta encontrar letras -> 3
console.log(Number("3 fotos"));                // Falla porque contiene letras -> NaN (Not a Number)

// --- De Número a Texto / Formato ---
const total = 75000 * 1.13;                    // Resultado con imprecisión decimal -> 84749.99999999999
console.log(total.toFixed(2));                 // Fija a 2 decimales y lo vuelve texto -> "84750.00"
console.log(typeof total.toFixed(2));          // Verifica el tipo de dato resultante -> "string"
console.log(total.toPrecision(3));             // Limita el resultado a 3 cifras significativas -> "8.47e+4"
console.log(total.toExponential(1));           // Convierte a notación científica -> "8.5e+4"
console.log((45000).toString() + 1);           // Convierte el número a texto y concatena -> "450001"

/* ======================================== S06 -> Control de flujo ======================================== */

// Condicionales (if, else if, else)
  const horas = 2;                               // Duración de la sesión

if (horas <= 1) {                              // ¿Una hora o menos?
    console.log("Sesión corta");
} else if (horas <= 3) {                       // Si no, ¿tres horas o menos? -> Se cumple esta
    console.log("Sesión media");
} else {                                       // En cualquier otro caso (ej. horas = 5)
    console.log("Sesión larga");
}

// El Operador Ternario
const fechas = 2;                              // Cantidad de fechas libres
// Asigna un texto u otro según la condición
const estado = fechas > 0 ? "Hay fechas" : "Sin fechas";
console.log(estado);                           // Muestra -> "Hay fechas"
// Uso directo dentro de un console.log
console.log(fechas === 1 ? "Queda 1" : `Quedan ${fechas}`); // Muestra -> "Quedan 2"

// Estructura switch y break
const dia = "sábado";                          // Día de la sesión

switch (dia) {
    case "sábado":
        console.log("Tarifa de fin de semana"); // Coincide y muestra este mensaje
        break;                                 // Sale del switch (sin break, seguiría con "domingo")
    case "domingo":
        console.log("Estudio cerrado");
        break;
    default:                                   // Se ejecuta si no es sábado ni domingo (ej. "martes")
        console.log("Tarifa normal");
}

// Depuración con Puntos de Interrupción (DevTools)
/*asos en el navegador: Presiona F12 → pestaña Sources → abre el archivo .js → haz clic en el número de línea para marcar el punto → recarga con F5 (avanza paso a paso con F10).*/
const precio = 45000;                          // Precio base
const descuento = 10;                          // Porcentaje (10%)

// Error de lógica: multiplica directo en lugar de dividir entre 100
const rebaja = precio * descuento;             // Calcula 450000 en vez de 4500
const total = precio - rebaja;                 // Pon el punto de interrupción en esta línea (clic en el N° de línea)
console.log("Total:", total);                  // Muestra un resultado ilógico -> "Total: -405000"
// • Continuar / Reanudar (F8): Sigue ejecutando el código hasta el siguiente punto de interrupción o hasta que termine.
// • Avanzar a la siguiente línea (F10 - Step over): Ejecuta la línea actual sin entrar dentro de las funciones que llama.
// • Entrar en la función (F11 - Step into): Salta a la primera línea de la función llamada en la línea actual para revisarla por dentro.
// • Salir de la función (Shift + F11 - Step out): Termina de ejecutar la función actual y vuelve a donde fue llamada.


// Control de Errores (try, catch, finally)
try {
    console.log("Inicio");                     // Se ejecuta normalmente
    const nombre = null;                       // Simulamos un dato vacío o cancelado
    console.log(nombre.toUpperCase());         // Falla: null no tiene métodos y salta al catch
    console.log("Esta línea no se muestra");   // Se omite por el error anterior
} catch (error) {
    console.log("Se atrapó:", error.message);  // Atrapa el fallo y muestra la descripción del error
} finally {
    console.log("Fin del intento");            // Se ejecuta SIEMPRE, haya o no haya ocurrido un error
}

console.log("El programa sigue");              // El código continúa sin haberse bloqueado

/* ======================================== S07 -> Bucles y vectores ======================================== */

// Ciclos: for, while y do while
  // --- Ciclo for (cuando se sabe cuántas veces repetir) ---
for (let i = 1; i <= 3; i++) {                 // inicio; condición; incremento de 1 en 1
    console.log(`Sesión número ${i}`);         // se repite 3 veces (1, 2 y 3)
}
  // --- Ciclo while (pregunta ANTES de entrar) ---
let fotos = 3;
while (fotos > 0) {                            // evalúa la condición antes de cada vuelta
    console.log(`Entregando la foto ${fotos}`);
    fotos--;                                   // resta 1 (si se olvida, crea un ciclo infinito)
}
  // --- Ciclo do while (hace PRIMERO y pregunta DESPUÉS) ---
let pendientes = 0;
do {
    console.log("Revisando la bandeja");       // se ejecuta al menos 1 vez, aunque sea false
} while (pendientes > 0);                      // evalúa al final: como es false, no repite

// Control dentro de Ciclos (continue y break)
const servicios = ["Retrato", "Familiar", "Eventos", "Perfil"];

for (const s of servicios) {
    if (s === "Familiar") continue;            // Salta esta vuelta y pasa directo a "Eventos"
    if (s === "Perfil") break;                 // Detiene todo el ciclo y sale inmediatamente
    console.log(s);                            // Muestra solo -> "Retrato" y "Eventos"
}
console.log("Fuera del ciclo");

// Vectores (Array)
const lista = ["Retrato", "Familiar", "Eventos"];
console.log(lista[0]);                         // Accede al primer elemento (posición 0) -> "Retrato"
console.log(lista.length);                     // Muestra la cantidad total de elementos -> 3

lista.push("Perfil");                          // Agrega un elemento al final del vector
console.log(lista.join(", "));                 // Une todos los elementos en un texto -> "Retrato, Familiar, Eventos, Perfil"

const ultimo = lista.pop();                    // Quita el último elemento y lo guarda en una variable
console.log(ultimo, lista.length);             // Muestra el elemento quitado y cuántos quedan -> "Perfil" 3

// Matrices (Filas y Columnas)
const dias = ["Lunes", "Martes"];
const agenda = [
    ["Retrato", "Libre", "Perfil"],            // Fila 0 (Lunes)
    ["Libre", "Familiar", "Libre"]             // Fila 1 (Martes)
];

console.log(agenda[1][1]);                     // Lee fila 1, columna 1 -> "Familiar"

  // Recorre todas las filas y las une con texto
for (let f = 0; f < agenda.length; f++) {
    console.log(`${dias[f]}: ${agenda[f].join(" | ")}`); // Muestra -> "Lunes: Retrato | Libre | Perfil" y "Martes: ..."
}

// Primer Contacto: Vector de Objetos
const tarifas = [
    { servicio: "Individual", precio: 45000 }, // Objeto 0
    { servicio: "Familiar", precio: 75000 }    // Objeto 1
];

for (const t of tarifas) {
    console.log(`${t.servicio}: ${t.precio}`); // Accede a cada dato con un punto -> "Individual: 45000"
}

/* =================================================== S08 - Funciones =================================================== */

// Declarar, Llamar, Parámetros y return

    // --- Función básica sin retorno ---
function saludar() {                           // Declaración (todavía no se ejecuta)
    console.log("Bienvenida a Luz Clara");
}
saludar();                                     // Llamada con paréntesis () -> ejecuta el código

    // --- Función con parámetro y return ---
function conIva(precio) {                      // 'precio' es el parámetro
    return Math.round(precio * 1.13);          // Devuelve el resultado y termina la función
}
console.log(conIva(45000));                    // 45000 es el argumento -> 50850
console.log(conIva());                         // Sin argumento: precio es undefined -> NaN

    // Tres Formas de Escribir una Función

        // 1. Declaración
    function enMinutos(horas) {
        return horas * 60;
    }

        // 2. Expresión (guardada en una const)
    const enMinutos2 = function (horas) {
        return horas * 60;
    };

        // 3. Flecha (si es de una línea, devuelve el resultado sin escribir 'return')
    const enMinutos3 = (horas) => horas * 60;

    console.log(enMinutos(2), enMinutos2(2), enMinutos3(2)); // Muestra -> 120 120 120

    // Validación al Inicio de la Función

function costoSesion(precio, horas) {
    if (isNaN(horas) || horas <= 0) {          // Revisa si horas no es número o es menor/igual a 0
        return "Horas inválidas";              // Sale aquí y no ejecuta la línea siguiente
    }
    return precio * horas;                     // Solo se ejecuta si el dato pasó la validación
}

console.log(costoSesion(30000, 2));            // Dato válido -> 60000
console.log(costoSesion(30000, 0));            // Dato inválido -> "Horas inválidas"
console.log(costoSesion(30000, "dos"));        // Dato inválido -> "Horas inválidas"

    // Ámbito: Variables Globales y Locales
const estudio = "Luz Clara";                   // Variable global: visible en todas partes

function mostrarCita() {
    const hora = "10:00 a. m.";                // Variable local: solo existe aquí adentro
    console.log(`${estudio} cita a las ${hora}`); // Puede usar tanto la global como la local
}

mostrarCita();                                 // Muestra -> "Luz Clara cita a las 10:00 a. m."
console.log(estudio);                          // Funciona -> "Luz Clara"
// console.log(hora);                          // Error (ReferenceError): 'hora' no existe afuera


    // Callbacks y Métodos de Vectores (forEach, map, filter)

    // --- Función propia que recibe un callback ---
function repetir(veces, accion) {              // 'accion' recibe una función
    for (let i = 1; i <= veces; i++) {
        accion(i);                             // Ejecuta el callback en cada vuelta
    }
}
repetir(3, (n) => console.log(`Foto ${n}`));   // Muestra -> "Foto 1", "Foto 2", "Foto 3"

    // --- Métodos de vectores con callbacks ---
const precios = [45000, 75000, 38000];

precios.forEach((p) => console.log(`${p}`));   // Ejecuta una acción por cada elemento
const conIva = precios.map((p) => Math.round(p * 1.13)); // Crea un vector NUEVO transformado
const baratos = precios.filter((p) => p < 50000);        // Crea un vector NUEVO con los que cumplen

console.log(conIva.join(", "));                // Muestra -> "50850, 84750, 42940"
console.log(baratos.join(", "));               // Muestra -> "45000, 38000"

    // Closure (La Función que Recuerda)

function crearContador() {
    let fotos = 0;                             // Variable local protegida
    return () => {                             // Función interna (closure)
        fotos++;                               // Recuerda y modifica 'fotos' en cada llamada
        return fotos;
    };
}

const contar = crearContador();                // Guarda la función interna en 'contar'
console.log(contar());                         // Muestra -> 1
console.log(contar());                         // Muestra -> 2 (no se reinicia a 0)
console.log(contar());                         // Muestra -> 3

/* =============================================== S09 - Objetos y clases =============================================== */

    // Objetos Literales: Propiedades y Métodos

const sesion = {
    servicio: "Familiar",                      // Propiedad: valor
    precio: 75000,
    horas: 2,
    resumen() {                                // Método: función dentro del objeto
        return `${this.servicio}: ${this.horas} h`; // 'this' accede a sus propias propiedades
    }
};

console.log(sesion.servicio);                  // Lectura con punto -> "Familiar"
console.log(sesion["precio"]);                 // Lectura con corchetes -> 75000

sesion.precio = 80000;                         // Modifica una propiedad existente (aunque sea const)
sesion.lugar = "Estudio";                      // Agrega una propiedad nueva
console.log(sesion.resumen());                 // Llama al método -> "Familiar: 2 h"
console.log(Object.keys(sesion).join(", "));   // Lista nombres de propiedades -> "servicio, precio, horas, resumen, lugar"

    // Clases: El Molde para Muchos Objetos

class Servicio {
    constructor(nombre, precio) {              // Se ejecuta automáticamente al usar 'new'
        this.nombre = nombre;                  // Asigna las propiedades a la nueva instancia
        this.precio = precio;
    }
    conIva() {                                 // Método compartido por todos los objetos creados
        return Math.round(this.precio * 1.13);
    }
}

const retrato = new Servicio("Individual", 45000);       // Crea una instancia del molde
const producto = new Servicio("Catálogo básico", 30000); // Crea otra instancia

console.log(retrato.nombre, retrato.conIva()); // Muestra -> "Individual" 50850
console.log(producto.nombre, producto.conIva()); // Muestra -> "Catálogo básico" 33900
console.log(retrato instanceof Servicio);      // Verifica si fue creado con esa clase -> true    

    // Métodos que Modifican el Estado del Objeto

class Agenda {
    constructor(dia) {
        this.dia = dia;
        this.citas = [];                       // Inicia con un vector vacío por cada instancia
    }
    agregar(cliente) {
        this.citas.push(cliente);              // Modifica el vector interno del objeto
    }
    cantidad() {
        return this.citas.length;              // Devuelve el total de citas registradas
    }
}

const lunes = new Agenda("Lunes");
lunes.agregar("Ana");
lunes.agregar("Luis");

console.log(`${lunes.dia}: ${lunes.citas.join(", ")}`); // Muestra -> "Lunes: Ana, Luis"
console.log(`Citas: ${lunes.cantidad()}`);     // Muestra -> "Citas: 2"

    // Arquitectura MVC (Modelo - Vista - Controlador)

        // 1. MODELO: Guarda los datos y valida las reglas (no imprime en consola)

    class Reserva {
        constructor(cliente, servicio, precio) {
            this.cliente = cliente;
            this.servicio = servicio;
            this.precio = precio;
        }
    }

    class Reservas {
        constructor() {
            this.lista = [];
        }
        agregar(reserva) {
            if (reserva.precio <= 0) return false; // Regla de negocio: rechaza precios en 0 o negativos
            this.lista.push(reserva);
            return true;
        }
        ingresos() {
            let suma = 0;
            this.lista.forEach((r) => { suma += r.precio; });
            return suma;
        }
    }

        // 2. VISTA: Únicamente muestra mensajes o errores al usuario

    class VistaReservas {
        mostrar(lista) {
            lista.forEach((r, i) => console.log(`${i + 1}. ${r.cliente} - ${r.servicio}`));
        }
        mostrarIngresos(monto) {
            console.log(`Ingresos: ${monto.toLocaleString("es-CR")}`);
        }
        error(texto) {
            console.error(texto);                  // Muestra el mensaje de error en rojo en consola
        }
    }

        // 3. CONTROLADOR: Recibe la acción, consulta al modelo y ordena a la vista

    class ControladorReservas {
        constructor(modelo, vista) {
            this.modelo = modelo;
            this.vista = vista;
        }
        reservar(cliente, servicio, precio) {
            const nueva = new Reserva(cliente, servicio, precio);
            if (!this.modelo.agregar(nueva)) {     // Si el modelo devuelve false...
                this.vista.error(`Precio inválido para ${cliente}`); // ...pide a la vista mostrar error
            }
        }
        actualizar() {
            this.vista.mostrar(this.modelo.lista);
            this.vista.mostrarIngresos(this.modelo.ingresos());
        }
    }

        // 4. ARRANQUE: Conecta las tres piezas (debe ejecutarse al final)

    const app = new ControladorReservas(new Reservas(), new VistaReservas());
    app.reservar("Ana Rodríguez", "Familiar", 75000);
    app.reservar("Prueba", "Individual", 0);       // Dispara el error en rojo desde la vista
    app.actualizar();                              // Muestra -> "1. Ana Rodríguez - Familiar" e "Ingresos: 75 000"

/* =============================================== S10 - Selectores y DOM =============================================== */

    // El Árbol del DOM y Navegación entre Nodos

const raiz = document.documentElement;           // Obtiene la etiqueta raíz <html>
const cuerpo = document.body;                    // Obtiene la etiqueta <body>

console.log(document.title);                     // Muestra el título de la pestaña -> "Luz-Clara | Index"
console.log(raiz.tagName);                       // Nombre de la etiqueta en mayúsculas -> "HTML"
console.log(cuerpo.children.length);             // Cantidad de etiquetas hijas directas dentro de <body>

const principal = cuerpo.children[1];            // Accede al segundo hijo de <body> (ej. <main>)
console.log(principal.parentElement.tagName);    // Sube al nodo padre -> "BODY"
console.log(principal.firstElementChild.id);     // Lee el id del primer hijo -> "portada"

    // Selectores: Buscar Elementos en la Página

    // --- Selectores que devuelven UN solo nodo (o null si no existe) ---
const cabecera = document.getElementById("cabecera");        // Busca por id (SIN escribir #)
const titulo = document.querySelector(".tarjeta-titulo");    // Busca el PRIMER elemento con esa clase CSS
const h1 = document.querySelector("#portada h1");            // Busca el <h1> dentro de #portada (CON #)

console.log(cabecera.tagName);                               // Muestra -> "HEADER"
console.log(titulo.textContent);                             // Muestra el texto -> "Retrato"

    // --- Selectores que devuelven VARIOS nodos (colecciones) ---
const tarjetas = document.getElementsByClassName("tarjeta"); // HTMLCollection (NO tiene .forEach)
const secciones = document.getElementsByTagName("section");  // HTMLCollection de etiquetas <section>
const lugares = document.getElementsByName("lugar");         // NodeList de inputs con ese atributo name
const todos = document.querySelectorAll(".tarjeta-titulo");  // NodeList con todos los que coinciden

console.log(tarjetas.length);                                // Cantidad de tarjetas encontradas -> 3
todos.forEach((t) => console.log(t.textContent));            // Recorre el NodeList e imprime cada título
lugares.forEach((r) => console.log(r.value));                // Lee el atributo value de opciones de formulario

    // Modificar Contenido (textContent vs innerHTML)

    // --- Cambiar solo texto plano ---
const titular = document.querySelector(".portada-titulo");
titular.textContent = "La luz cuenta su historia";           // Reemplaza el texto (si pones etiquetas, se ven escritas)

    // --- Cambiar incluyendo etiquetas HTML ---
const montos = document.querySelectorAll(".tarjeta-precio");
const desde = [45000, 30000, 120000];

montos.forEach((p, i) => {
    const m = desde[i].toLocaleString("es-CR");
    p.innerHTML = `Desde <strong>₡${m}</strong>`;            // Interpreta <strong> y lo muestra en negrita
});

// --- Vaciar un contenedor por completo ---
// contenedor.innerHTML = "";                                // Borra todo el contenido interno antes de volver a llenarlo

    // Crear y Agregar Nodos Nuevos (createElement y append)

const horario = document.querySelector(".lista-simple");     // 1. Selecciona el contenedor padre (ej. una <ul>)

const nuevo = document.createElement("li");                  // 2. Crea la etiqueta <li> (aún no se ve en pantalla)
nuevo.textContent = "Feriados: cerrado";                     // 3. Le asigna su texto

horario.append(nuevo);                                       // 4. Lo inserta como último hijo (ahora sí es visible)

/* ==================================================== S12 - Eventos ==================================================== */

    // Registrar Eventos (addEventListener vs onclick)

const boton = document.querySelector(".portada .boton");

    // Forma recomendada: suma funciones y espera a que ocurra el clic
boton.addEventListener("click", () => {
    console.log("Función 1: mostrar precio");
});
boton.addEventListener("click", () => {
    console.log("Función 2: contar visitas");      // Se ejecutan ambas en orden
});

    // Referencia por nombre (sin paréntesis para no ejecutarla de inmediato)
function avisar() {
    console.log("Clic detectado");
}
boton.addEventListener("click", avisar);           // Correcto: sin ()

    // El Objeto Evento y preventDefault()

    // --- En un enlace (evita que navegue a otra página) ---
const enlace = document.querySelector(".portada .boton");
enlace.addEventListener("click", (evento) => {
    evento.preventDefault();                       // Cancela la navegación del enlace
    console.log(`Tipo de evento: ${evento.type}`); // Qué pasó -> "click"
    console.log(`Ocurrió en: ${evento.target.textContent}`); // Nodo pulsado -> "Reservar una Sesión"
});

    // --- En un formulario (evita que la página se recargue y se pierdan los datos) ---
const formulario = document.querySelector("#form-reserva");
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();                       // Evita la recarga de la página
    console.log("Formulario procesado con JS sin perder datos");
});

    // Eventos de Mouse (click, dblclick, mouseover, mouseout, mousemove)

    // --- Clic y Doble Clic ---
const titulos = document.querySelectorAll(".tarjeta-titulo");
titulos.forEach((t) => {
    t.addEventListener("click", () => {            // Un clic
        console.log(`Clic en: ${t.textContent}`);
    });
    t.addEventListener("dblclick", () => {         // Doble clic (dispara también 2 clics antes)
        t.textContent = t.textContent.toUpperCase(); // Pasa el título a mayúsculas en la página
    });
});

    // --- Entrada, salida y movimiento del puntero ---
const caja = document.querySelector(".portada-caja");
const bajada = document.querySelector(".portada-bajada");

caja.addEventListener("mouseover", () => {         // El puntero entra en la caja
    console.log("El puntero entró");
});
caja.addEventListener("mouseout", () => {          // El puntero sale de la caja
    console.log("El puntero salió");
});
caja.addEventListener("mousemove", (e) => {        // Coordenadas en píxeles mientras se mueve
    bajada.textContent = `Puntero en x: ${e.clientX} y: ${e.clientY}`;
});

    // Eventos de Teclado y Formularios (keydown, keyup, input, change)

const campoNombre = document.getElementById("nombre");

    // keydown: al bajar la tecla (la letra aún no aparece en .value)
campoNombre.addEventListener("keydown", (e) => {
    console.log(`Tecla pulsada: ${e.key}`);        // Muestra "a", "A", "Enter", "Escape"...
});

    // keyup: al soltar la tecla (el texto ya está actualizado)
campoNombre.addEventListener("keyup", () => {
    console.log(`Texto actual: ${campoNombre.value}`);
});

    // input: detecta escribir, borrar o pegar con el mouse en tiempo real
campoNombre.addEventListener("input", () => {
    console.log(`Caracteres: ${campoNombre.value.length}`);
});

    // change: se dispara una sola vez al salir del campo o elegir en <select>, radio o checkbox
campoNombre.addEventListener("change", () => {
    console.log("Cambio confirmado");
});

    //Eventos de Carga de Página (DOMContentLoaded y load)

    // DOMContentLoaded: corre apenas se lee todo el HTML (los nodos ya existen)
document.addEventListener("DOMContentLoaded", () => {
    const cab = document.getElementById("cabecera");
    console.log(`HTML listo. Cabecera: <${cab.tagName}>`);
});

    // load: corre después, cuando también terminaron de cargar imágenes y hojas de estilo
window.addEventListener("load", () => {
    console.log("Página, estilos e imágenes cargados por completo");
});

/* ============================================ S13 - Estilos con JavaScript ============================================ */

    // Propiedad element.style (en camelCase)

const tarjeta = document.querySelector(".tarjeta");
tarjeta.style.border = "3px solid #c87941";          // Aplica borde directo al elemento
tarjeta.style.padding = "3.2rem";                    // Asigna relleno interior con unidad
tarjeta.style.maxWidth = "30rem";                    // En camelCase (equivale a max-width)
tarjeta.style.backgroundColor = "#f0eee9";           // En camelCase (equivale a background-color)

const tituloT = tarjeta.querySelector(".tarjeta-titulo");
tituloT.style.fontSize = "2.6rem";                   // Cambia tamaño de letra
tituloT.style.textTransform = "uppercase";           // Convierte a mayúsculas en estilo
tituloT.style.textAlign = "left";                    // Alinea el texto a la izquierda

console.log(`Borde: ${tarjeta.style.border}`);       // Lee estilo definido por JS -> "3px solid rgb(200, 121, 65)"
console.log(`Color (style): "${tituloT.style.color}"`); // Si el color viene del CSS externo, sale vacío ""

    // Flujo y Posicionamiento (display y position)

const testimonio = document.getElementById("testimonio");
testimonio.style.display = "none";                   // Oculta el nodo y no ocupa espacio en la página
console.log(`display: ${testimonio.style.display}`);  // Muestra -> "none"

testimonio.style.display = "";                       // Limpia el estilo en línea y restaura el valor del CSS
console.log(`display después: "${testimonio.style.display}"`); // Muestra -> ""

const logo = document.querySelector(".logo");
logo.style.position = "relative";                    // Habilita desplazamiento relativo a su posición
logo.style.left = "2rem";                            // Mueve 2rem a la derecha
console.log(`Logo: ${logo.style.position}, left ${logo.style.left}`); // Muestra posición y desplazamiento

    // Clases CSS con classList (add, remove, toggle, contains)

const aviso = document.querySelector(".portada-bajada");
aviso.classList.add("aviso-error");                  // Agrega la clase CSS "aviso-error"
console.log(`Clases: ${aviso.className}`);           // Muestra todas las clases actuales del elemento

aviso.classList.remove("aviso-error");               // Quita la clase "aviso-error"
console.log(`Sin clase: ${aviso.className}`);        // Confirma que ya no está la clase

const tarjetas = document.querySelectorAll(".tarjeta");
tarjetas.forEach((t) => {
    t.addEventListener("click", () => {
        t.classList.toggle("resaltada");             // Si no la tiene la pone; si la tiene la quita
        const activa = t.classList.contains("resaltada"); // Devuelve true si está puesta, false si no
        const nombre = t.querySelector(".tarjeta-titulo").textContent;
        console.log(`${nombre} resaltada: ${activa}`); // Muestra el estado tras el clic
    });
});

    // Transiciones Suaves (transition en CSS + classList en JS)

// Suponiendo que en CSS .tarjeta tiene transition y .tarjeta.resaltada define outline-color y background-color:
const primeraTarjeta = document.querySelector(".tarjeta");
primeraTarjeta.classList.add("resaltada");           // Activa la clase y el navegador anima la transición

/* ============================================= S14 - Estados de controles ============================================= */

    // Casillas (checkbox) y Estado disabled

const acepto = document.getElementById("acepto");              // Casilla de verificación (<input type="checkbox">)
const enviar = document.querySelector("#solicitud button[type=submit]"); // Botón de envío

enviar.disabled = !acepto.checked;                             // Apaga el botón al cargar si no está marcada (true)
console.log(`¿Deshabilitado al inicio? ${enviar.disabled}`);   // Muestra -> true

acepto.addEventListener("change", () => {                      // Escucha cada cambio en la casilla
    enviar.disabled = !acepto.checked;                         // Habilita el botón solo si acepto.checked es true
    console.log(`Marcada: ${acepto.checked} | Botón apagado: ${enviar.disabled}`);
});

    // Botones de Opción (radio)

const lugares = document.getElementsByName("lugar");           // Colección de los radios del grupo name="lugar"

// Buscar cuál está marcado actualmente (devuelve null si ninguno lo está)
const inicial = document.querySelector('input[name="lugar"]:checked');
console.log(`Marcado al cargar: ${inicial}`);                  // Muestra -> null

lugares[1].checked = true;                                     // Marca el segundo radio desde JS (no dispara 'change')
const marcado = document.querySelector('input[name="lugar"]:checked');
console.log(`Marcado ahora: ${marcado.value}`);                // Lee su valor -> "exteriores"

lugares[2].checked = true;                                     // Marca el tercero y desmarca el segundo automáticamente
console.log(`Pos 1: ${lugares[1].checked}, Pos 2: ${lugares[2].checked}`); // Muestra -> false, true

// Escuchar cuando la persona hace clic para cambiar de opción
lugares.forEach((r) => {
    r.addEventListener("change", () => console.log(`Eligió: ${r.value}`));
});

    // Listas Desplegables (select)

const sel = document.getElementById("tipo");                   // Lista desplegable (<select id="tipo">)

console.log(`Total de opciones: ${sel.options.length}`);       // Cantidad de <option> dentro del select
console.log(`Inicial: "${sel.value}" en pos ${sel.selectedIndex}`); // Al inicio suele ser "" y posición 0

sel.value = "producto";                                        // Selecciona desde JS la opción con value="producto"
const textoVisible = sel.selectedOptions[0].textContent;       // Lee el texto visible de la opción elegida
console.log(`Ahora: ${sel.value} (pos ${sel.selectedIndex}) -> ${textoVisible}`);

// Crear y agregar una opción nueva deshabilitada (se ve, pero no se puede elegir)
const opcionNueva = document.createElement("option");
opcionNueva.value = "boda";                                    // Valor interno
opcionNueva.textContent = "Boda (próximamente)";               // Texto visible
opcionNueva.disabled = true;                                   // Aparece gris y bloqueada
sel.append(opcionNueva);                                       // La añade al final de la lista

sel.value = "";                                                // Reinicia la lista a la opción por defecto

/* ========================================== S15 - JSON - Almacenamiento local ========================================== */

    // Formato JSON (JSON.stringify y JSON.parse)

const reserva = { cliente: "Ana Rodríguez", servicio: "Retrato", precio: 45000, pagada: false };

// --- De objeto a texto JSON ---
const texto = JSON.stringify(reserva);             // Convierte el objeto en una cadena de texto JSON
console.log(`Tipo: ${typeof texto}`);              // Muestra -> "string"
console.log(texto);                                // Muestra -> '{"cliente":"Ana Rodríguez",...}'

// --- De texto JSON a objeto nuevo ---
const copia = JSON.parse(texto);                   // Reconstruye un objeto desde el texto JSON
console.log(`Tipo: ${typeof copia} | Cliente: ${copia.cliente}`); // Muestra -> "object | Cliente: Ana Rodríguez"

// --- Formatear con sangría (útil para leer en consola) ---
const lista = [reserva, { cliente: "Luis Ruiz", servicio: "Producto", precio: 30000, pagada: true }];
console.log(JSON.stringify(lista, null, 2));       // Imprime el JSON ordenado con 2 espacios de sangría

    // Almacenamiento Local (localStorage)

// --- Guardar y leer texto simple ---
localStorage.setItem("estudio", "Luz Clara");      // Guarda (o reemplaza) el par clave -> valor
console.log(localStorage.getItem("estudio"));      // Lee el valor -> "Luz Clara"
console.log(localStorage.getItem("color"));        // Si la clave no existe -> null

// --- Guardar y leer números (siempre vuelven como texto) ---
localStorage.setItem("precio", 45000);             // Lo guarda como "45000" (string)
const precioGuardado = Number(localStorage.getItem("precio")); // Se convierte con Number() para calcular

// --- Consultar cantidad y borrar claves ---
console.log(`Claves guardadas: ${localStorage.length}`); // Muestra cuántas claves hay almacenadas
localStorage.removeItem("precio");                 // Borra ÚNICAMENTE la clave "precio"
localStorage.clear();                              // Borra TODAS las claves guardadas de este sitio

    // Guardar y Recuperar Objetos o Vectores en localStorage

// --- Guardar un objeto correctamente ---
localStorage.setItem("reserva", JSON.stringify({ cliente: "Ana", precio: 45000 }));

// --- Leerlo y reconstruirlo (revisando antes que no sea null) ---
const crudo = localStorage.getItem("reserva");
if (crudo !== null) {
    const leida = JSON.parse(crudo);               // Convierte el texto de vuelta a objeto
    console.log(`Cliente: ${leida.cliente}`);      // Muestra -> "Cliente: Ana"
}

// --- Patrón de contador persistente al recargar (F5) ---
const guardadas = localStorage.getItem("visitas"); // Devuelve null la primera vez
const visitas = guardadas === null ? 1 : Number(guardadas) + 1;
localStorage.setItem("visitas", visitas);          // Actualiza el conteo guardado
console.log(`Visitas acumuladas: ${visitas}`);     // Sube 1, 2, 3... cada vez que se recarga

    // Controlar el Límite de Espacio (QuotaExceededError)

localStorage.setItem("nota", "Dato previo seguro");
const enorme = "x".repeat(6000000);                // Texto de 6 millones de caracteres (excede ~5 MB)

try {
    localStorage.setItem("enorme", enorme);        // Intenta guardar y falla aquí
    console.log("Guardado");                       // No se ejecuta
} catch (error) {
    console.log(`No se pudo guardar: ${error.name}`); // Muestra -> "No se pudo guardar: QuotaExceededError"
    console.log(`Nota anterior: ${localStorage.getItem("nota")}`); // Sigue intacta -> "Dato previo seguro"
}

/* ======================== S16 - Servicios web y búsquedas en JSON - S17 - Geolocalización ======================== */

    // Métodos Avanzados de Vectores (find, filter, map, reduce, sort)

const servicios = [
    { nombre: "Retrato individual", categoria: "retrato", precio: 45000, disponible: true },
    { nombre: "Retrato familiar", categoria: "retrato", precio: 65000, disponible: false },
    { nombre: "Producto", categoria: "producto", precio: 30000, disponible: true },
    { nombre: "Evento", categoria: "evento", precio: 120000, disponible: true }
];

// find: devuelve el PRIMER objeto que cumple la condición (o undefined si ninguno cumple)
const barato = servicios.find((s) => s.precio < 50000);
console.log(barato.nombre);                        // Muestra -> "Retrato individual"

// filter: devuelve un vector NUEVO con TODOS los que cumplen
const retratos = servicios.filter((s) => s.categoria === "retrato");
console.log(retratos.length);                      // Muestra -> 2

// map: devuelve un vector NUEVO del mismo largo con cada elemento transformado
const nombres = servicios.map((s) => s.nombre.toUpperCase());
console.log(nombres.join(" | "));                  // Muestra -> "RETRATO INDIVIDUAL | RETRATO FAMILIAR..."

// reduce: acumula todo el vector en UN solo valor (el 0 es el valor inicial de suma)
const total = servicios.reduce((suma, s) => suma + s.precio, 0);
console.log(total);                                // Muestra -> 260000

// sort: ordena (a - b de menor a mayor). Se usa slice() antes para no alterar el vector original
const ordenados = servicios.slice().sort((a, b) => a.precio - b.precio);
console.log(ordenados.map((s) => s.precio).join(" < ")); // Muestra -> "30000 < 45000 < 65000 < 120000"

// Encadenar métodos: el resultado de uno entra directo al siguiente
const disponibles = servicios.filter((s) => s.disponible).map((s) => s.nombre);
console.log(disponibles.join(", "));               // Muestra -> "Retrato individual, Producto, Evento"

    // Servicios Web (fetch y JSON Asíncrono)

console.log("1. Pidiendo datos...");

fetch("data/servicios.json")                       // Solicita el archivo JSON a esa ruta
    .then((respuesta) => respuesta.json())         // Convierte la respuesta de texto JSON a objeto JS
    .then((datos) => {                             // Se ejecuta cuando los datos ya están listos
        console.log(`3. Llegó: ${datos.estudio} (${datos.servicios.length} servicios)`);
        console.log(`Ubicación: ${datos.ubicacion.barrio}`);
    });

console.log("2. La página sigue funcionando mientras llega la respuesta"); // Corre ANTES que el paso 3

    // Geolocalización (navigator.geolocation)

console.log(`¿Soporta geolocalización? ${"geolocation" in navigator}`); // Verifica soporte -> true

function exito(posicion) {                         // Se ejecuta si la persona acepta compartir ubicación
    const lat = posicion.coords.latitude.toFixed(4);
    const lng = posicion.coords.longitude.toFixed(4);
    console.log(`Ubicación: ${lat}, ${lng}`);      // Muestra latitud y longitud (ej. 9.9356, -84.0512)
}

function error(problema) {                         // Se ejecuta si rechaza el permiso o falla la señal
    console.log(`No se pudo: ${problema.message} (código ${problema.code})`);
}

// Envía la solicitud pasando ambas funciones (éxito y error)
navigator.geolocation.getCurrentPosition(exito, error);
console.log("Solicitud enviada: esperando permiso del usuario...");

/* ================================================== S18 - Web Workers ================================================== */

    // El Problema: Bloqueo del Hilo Principal (SIN Worker)

const inicio = Date.now();                         // Guarda la hora exacta de inicio (en milisegundos)
let primos = 0;

for (let n = 2; n <= 10000000; n++) {              // Ciclo pesado: bloquea la página hasta terminar
    if (esPrimo(n)) primos++;
}

const ms = Date.now() - inicio;                    // Calcula cuánto tiempo tardó la operación
console.log(`SIN worker: ${primos} primos (${ms} ms)`); // Muestra el resultado al desbloquearse

    // Las 4 Piezas de un Web Worker (Desde la Página Principal)

// 1. Crear: instancia el worker apuntando a su archivo JS
const trabajador = new Worker("js/calculo.js");

// 3. Recibir la respuesta: escucha cuando el worker termina y envía un dato
trabajador.onmessage = (evento) => {
    console.log(`Resultado recibido: ${evento.data}`); // evento.data contiene lo que envió el worker
    trabajador.terminate();                            // 4. Cerrar: libera memoria y detiene el hilo
};

// 2. Enviar: manda el dato de entrada al worker para que empiece a trabajar
trabajador.postMessage(10000000);
console.log("La página sigue libre mientras el worker calcula"); // Se ejecuta de inmediato sin esperar

    // Código Dentro del Archivo del Worker (js/calculo.js)

function esPrimo(n) {                              // Función auxiliar propia dentro del worker
    for (let d = 2; d * d <= n; d++) {
        if (n % d === 0) return false;
    }
    return n > 1;
}

// Escucha el mensaje que llega desde la página principal
onmessage = (evento) => {
    const limite = evento.data;                    // Extrae el número enviado por la página (ej. 10000000)
    let primos = 0;

    for (let n = 2; n <= limite; n++) {
        if (esPrimo(n)) primos++;
    }

    postMessage(primos);                           // Envía el resultado de vuelta a la página principal
};
