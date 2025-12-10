
//1. Constantes y variables
const todoForm = document.querySelector("#todo-form");
const todoList = document.querySelector("#todo-list");
const descripcionInput = document.querySelector("#descripcion");
const fechaInput = document.querySelector("#fecha");
const prioridadSelect = document.querySelector("#prioridad");
const idInput = document.querySelector("#id");

let tareas = [];  // Array para almacenar las tareas

function agregarTarea(e){
    e.preventDefault(); // Prevenir el envío del formulario
    
    //1. Validar entradas
    if(descripcionInput.value.trim() === '' || fechaInput.value === '' || prioridadSelect.value === ''){
        alert('Por favor, completa TODOS los campos'); 
        return;
    }

    let mensaje = '';
    if(idInput.value != ''){ //si es diferente de nada (algo) entonces editar
        //buscar la tarea en el array por su id
        const id = parseInt(idInput.value);
        const posicion = tareas.findIndex( tarea => tarea.id == id);
        //validar que se encontró la tarea
        if (posicion === -1){
            alert('Error: Tarea no encontrada');
            return;
        }
        tareas[posicion].descripcion = descripcionInput.value.trim();
        tareas[posicion].fecha = fechaInput.value;
        tareas[posicion].prioridad = prioridadSelect.value;
        idInput.value = ''; //limpiar el campo oculto
        mensaje = 'Tarea editada correctamente';
    }else{ //agregar NUEVA tarea
        // 2. Crear objeto tarea
        const nuevaTarea = {
            id : Date.now(),
            descripcion : descripcionInput.value.trim(),
            fecha : fechaInput.value,
            prioridad : prioridadSelect.value,
            estado: false
        }
        // 3. Agregar el objeto al array de tareas
        tareas.push(nuevaTarea);
        mensaje = 'Nueva tarea agregada';
    }
    
    //4. Convertir el array a formato JSON (string)
    const tareasJSON = JSON.stringify(tareas);  
    
    //5. Guardar en localStorage el string JSON
    localStorage.setItem('misTareas', tareasJSON);
    // console.log('Tareas en formato JSON:', tareasJSON);
    
    // 5. Mostrar la tarea en la lista
    listarTareas();

    // 6. Limpiar el formulario
    todoForm.reset();
    
    alert(mensaje);
}

// Carga Inicial
document.addEventListener("DOMContentLoaded", () => {
    todoForm.addEventListener('submit', agregarTarea);
    listarTareas();
    
});

function listarTareas(){
    // 1. Leer las tareas desde localStorage
    let misTareas = localStorage.getItem('misTareas');
    console.log('Tareas desde localStorage (string JSON):', misTareas);
    if(!misTareas){ //si esta vacio 
        tareas = [];
        return;
    }
    //2. Convertir el string JSON a un array de objetos
    tareas = JSON.parse(misTareas);

    //limpiar el contenido actual del listado de tareas
    todoList.textContent = '';
    
    
    //recorrer cada elemento del array de tareas
    tareas.forEach( tarea =>{
        const li = document.createElement('li'); //crear un elemento li
        li.dataset.id = tarea.id; //asignar un atributo data-id con el id de la tarea
        li.innerHTML = `<div class="contenido-tarea">
                    <input type="checkbox" onclick="cambiarEstado(${tarea.id})" class="check-tarea" ${(tarea.estado) ? 'checked' : ''}>
                    <div class="detalle-tarea">
                        <span class="descripcion ${(tarea.estado) ? 'completado' : ''}">${tarea.descripcion}</span>
                        <div class="info-tarea">
                            <span class="fecha ${(tarea.estado) ? 'completado' : ''}">${tarea.fecha}</span>
                            <span class="${tarea.prioridad} ${(tarea.estado) ? 'completado' : ''}">Prioridad: ${tarea.prioridad}</span>
                        </div>
                    </div>
                </div>
                <div class="botones">
                    <button class="btnEditar" onclick="editarTarea(${tarea.id})"><img src="assets/images/edit.png" class="icon"></button>
                    <button class="btnEliminar" onclick="eliminarTarea(${tarea.id})"><img src="assets/images/trash.png" class="icon"></button>
                </div>`
        todoList.appendChild(li); //agregar el li al ul 
    });
}


function editarTarea(id){
    // 1. Buscar la tarea en el array por su id
    const consulta =  tareas.find( tarea => tarea.id == id); //si no encuentra nada devuelve undefined
    console.log('Tarea encontrada para editar:', consulta);
    descripcionInput.value = consulta.descripcion;
    fechaInput.value = consulta.fecha;
    prioridadSelect.value = consulta.prioridad;
    idInput.value = consulta.id;
}



function eliminarTarea(id){
    // 1. Confirmar eliminación
    const confirmar = confirm("¿Estás seguro de que deseas eliminar esta tarea?");
    if(confirmar == false){
        return;
    }
    
    // 2. filtrar el array de tareas para eliminar la tarea con el id dado
    const nuevasTareas = tareas.filter(tarea => tarea.id != id);
    // 3. Almaceno en localstorage el nuevo array
    localStorage.setItem('misTareas', JSON.stringify(nuevasTareas));
    //4 Vuelvo cargar la lista de tareas
    listarTareas();
}

function cambiarEstado(id){
    // 1. Buscar la tarea en el array por su id
    const posicion = tareas.findIndex( tarea => tarea.id == id);
    //2. cambiar el estado de la tarea
    tareas[posicion].estado = !tareas[posicion].estado;
    //3. Almaceno en localstorage el nuevo array  
    localStorage.setItem('misTareas', JSON.stringify(tareas));
    //4 Vuelvo cargar la lista de tareas
    listarTareas();
}

/**
 * 
 *  Ternario 
 *  ${tarea.estado == true ? 'completado' : ''}
 */
