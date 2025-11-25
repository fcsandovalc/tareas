//Cada tarea tiene que tener asociado un userId
//Creacion de un usuario users

const btnBuscar = document.getElementById("btn-buscar")
const sectionTareas = document.getElementById("section-tareas")
const btnAgregarTarea = document.getElementById("btn-form")
const btnEliminar = document.getElementById("btn-eliminar-${tarea.id}")

let tareasForm = []
let tareasApi = []
let todas = []


// Clase Tarea 


class Tarea {
    constructor(id, title, description, completed) {
        this.id = id
        this.title = title
        this.description = description
        this.completed = completed
    }

    mostrarDetalles() {
        console.log(`Esta es la descripcion de la tarea ${this.title}: ${this.description} `)
    }
}

class ListaTareas {
    constructor() {
        this.tareas = []
    }

    agregarTarea(tarea) {
        this.tareas.push(tarea)
        console.log("Tarea agregada")
    }

    eliminarTarea(id) {
        for (let i = 0; i < this.tareas.length; i++) {
            if (this.tareas[i].id === id) {
                this.tareas.splice(i, 1)
                console.log("Tarea eliminada")
            }
        }
    }

    marcarComoCompletada(id) {
        for (let i = 0; i < this.tareas.length; i++) {
            if (this.tareas[i].id === id) {
                this.tareas[i].completed = true //Marcarla como completada
                console.log("Tarea marcada como completada.")
            }
        }
    }

    mostrarTareas() {
            for (let i = 0; i < this.tareas.length; i++) {
                this.tareas[i].mostrarDetalles()
            }
    }
}

async function cargarTareas() {
    sectionTareas.innerHTML = `<p class="text-center">Cargando tareas...</p>`

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos")
        tareasApi = (await response.json()).slice(0, 10)
        mostrarTareas()


    } catch (error) {
        console.error("Error", error)
        sectionTareas.innerHTML = `<p class="text-center">Error al cargar tareas.</p>`

    }
}

function eliminarTarea(id) {
    tareasForm = tareasForm.filter(tarea => tarea.id !== id)

    tareasApi = tareasApi.filter(tarea => tarea.id !== id)

    mostrarTareas()
}

function crearTarea(){
    const id = parseInt(document.getElementById("input-id").value)
    const title = document.getElementById("input-titulo").value.trim()
    const description = document.getElementById("input-descripcion").value.trim()
    const completed = document.getElementById("radioCompleto").checked

    if(!id || !title || !description){
        alert("Debes completar todos los campos")
        return
    }

    const nuevaTarea = new Tarea(id, title, description, completed)
    tareasForm.push(nuevaTarea)
    mostrarTareas()
    alert("Tarea creada!")

    document.getElementById("input-id").value = ""
    document.getElementById("input-titulo").value = ""
    document.getElementById("input-descripcion").value = ""
    document.getElementById("radioCompleto").checked = false

     
}

function mostrarTareas() {
    sectionTareas.innerHTML = ``
    const primeras_apis = tareasApi.slice(0, 5)

    todas = [...primeras_apis, ...tareasForm]

    for (let i = 0; i < todas.length && i < 10; i++) {
        const tarea = todas[i]

        sectionTareas.innerHTML += `
        <div class="col-12 col-md-6 col-lg-3"> 
           <div class="card border-secondary  h-100 d-flex">
                        <div class="card-body d-flex flex-column">
                            <ul class="list-group list-group-flush">
                                <li class="list-group-item border-warning"><strong>Id:</strong> ${tarea.id}</li>
                                <li class="list-group-item border-warning"><strong>Titulo:</strong> ${tarea.title}</li>
                                <li class="list-group-item border-warning"><strong>Descripción: </strong> ${tarea.description || "No hay descripción"}</li>
                            </ul>
                            <div class="form-check ">
                                <input class="form-check-input border-warning" type="radio" name="estadoTarea-${tarea.id}" id="radio-completo-${tarea.id}" ${tarea.completed ? "checked" : ""}>
                                <label class="form-check-label" for="radio-completo-${tarea.id}">
                                    Tarea Completa
                                </label>
                            </div>
                            <button class="btn btn-danger btn-sm mt-auto" id="btn-eliminar-${tarea.id}">Eliminar Tarea</button>
                        </div>
                    </div>
                </div>
        `
    }
}

btnAgregarTarea.addEventListener("click", () => {
    crearTarea()
})


btnBuscar.addEventListener("click", () => {
    cargarTareas()

})

document.addEventListener("click", (e) => {
    if (e.target.matches("[id^='btn-eliminar-']")) {
        const id = parseInt(e.target.id.replace("btn-eliminar-", ""))
        eliminarTarea(id)
    }
})

const tareanueva1 = new Tarea(3, "jfhjh", "hola", false)

const tareanueva2 = new Tarea(199, "hola", "jjajaja", true)
tareasForm.push(tareanueva2)

let lista = new ListaTareas
lista.agregarTarea(tareanueva1)

tareasForm.push(...lista.tareas)
