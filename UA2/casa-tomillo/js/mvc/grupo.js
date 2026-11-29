//grupo,js - ARRANQUE: une el modelo, la vista y el controlador
const modelo = new Grupo("Masa madre"); //nueva instancia del modelo, cuenta con el nombre del taller
const vista = new VistaGrupo();
const controlGrupo = new ControladorGrupo(modelo, vista); //nueva instancia del controlador. Recibe los dos objetos creados en las 2 lineas anteriores. Le llame control grupo para recordar que es una instancia del controlador y no confundila con el modelo: Grupo

controlGrupo.inscribir("Marta Solís", 3); //metodo del controlador, esta es la acción del usuario.
controlGrupo.inscribir("Jorge Vega", 4);
controlGrupo.inscribir("Elena Ruiz", 2);
controlGrupo.actualizar(); //cuando los datos anteriores esten registrados mandara la orden al controlador para mandar la información a vista.js
