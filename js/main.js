// Constante para la clave de localStorage
const STORAGE_KEY = 'listaDeTareas';

// Array de objetos para almacenar las tareas. Se inicializa cargando datos de localStorage.
let tareas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Referencias a elementos del DOM (Entradas y Salidas)
const form = document.getElementById('formulario-tarea');
const input = document.getElementById('input-nueva-tarea');
const listaUL = document.getElementById('lista-tareas-ul');
const btnLimpiar = document.getElementById('btn-limpiar-storage');

// Función para guardar el array 'tareas' en localStorage
function guardarTareasEnStorage() {
    // Convierte el array de objetos a una cadena JSON y lo guarda
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}

function renderizarTareas() {
    // 1. Limpia la lista existente antes de renderizar
    listaUL.innerHTML = ''; 

    // 2. Itera sobre el array de tareas 
    tareas.forEach((tarea, index) => {
        // Crea el elemento li para la nueva tarea
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${tarea.texto}</span>
            <button class="btn-eliminar" data-indice="${index}">Eliminar</button>
        `;
        
        // Adjunta el nuevo elemento a la lista
        listaUL.appendChild(li);
    });
}

function agregarTarea(e) {
    // Evita el comportamiento por defecto de recargar la página
    e.preventDefault(); 
    
    const nuevoTexto = input.value.trim(); // Lee la entrada y elimina espacios

    // Control de Ingreso (Interactividad)
    if (nuevoTexto !== "") {
        // Crea un objeto para la tarea (Escalabilidad)
        const nuevaTarea = {
            id: Date.now(), // Un ID único
            texto: nuevoTexto,
            completada: false
        };

        // Proceso: Añade la nueva tarea al array
        tareas.push(nuevaTarea);

        // Actualiza el Storage y el DOM
        guardarTareasEnStorage();
        renderizarTareas();

        // Limpia el input del formulario
        input.value = '';
    }
}

function eliminarTarea(e) {
    // Verifica que el clic haya sido en el botón de eliminar
    if (e.target.classList.contains('btn-eliminar')) {
        const indice = parseInt(e.target.dataset.indice);
        
        // Proceso: Elimina la tarea del array usando el índice
        tareas.splice(indice, 1);

        // Actualiza el Storage y el DOM
        guardarTareasEnStorage();
        renderizarTareas();
    }
}

// 1. Evento para agregar tarea: Se escucha la sumisión del formulario
form.addEventListener('submit', agregarTarea);

// 2. Evento para eliminar tarea: Se escucha en la lista UL (Delegación de eventos)
listaUL.addEventListener('click', eliminarTarea);

// 3. Evento para limpiar localStorage (opcional)
btnLimpiar.addEventListener('click', () => {
    if (confirm('¿Estás seguro de que quieres eliminar TODAS las tareas guardadas?')) {
        localStorage.clear();
        tareas = []; // Reinicia el array
        renderizarTareas();
    }
});

// 4. Invocación Inicial: Carga y muestra las tareas al cargar la página
renderizarTareas();