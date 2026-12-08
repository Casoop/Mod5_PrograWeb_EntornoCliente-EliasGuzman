//calculo.js -  web worker: hace el cálculo largo en otro hilo
//Un worker no puede usar document: recibe datos, calcula y responde.

//¿n es primo? Se prueba dividir entre 2, 3, 4… hasta la raíz de n
function esPrimo(n) {
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return n > 1;
}

// onmessage: llega el número que envió la página (evento.data)
onmessage = (evento) => {
  const limite = evento.data;
  let primos = 0;
  for (let n = 2; n <= limite; n++) {
    if (esPrimo(n)) primos++;
  }
  postMessage(primos);
};
