// Ejercicio 2 JavaScript

// EJECUTAR ESTOS CODIGOS DESDE LA CONSOLA DEL NAVEGADOR PARA VER LOS RESULTADOS

// Punto 1

// Creamos un array de objetos que representan a los alumnos, cada objeto tiene el nombre del alumno, un array con sus notas (3 notas) y asistencia.

let alumnos = [
    {
        nombre: "Alba",
        notas: [8, 4, 8],
        asistencia: 75
    },
    {
        nombre: "Alcorta",
        notas: [0, 7, 9],
        asistencia: 70
    },
    {
        nombre: "Birt",
        notas: [7, 0, 8],
        asistencia: 80
    },
    {
        nombre: "Bustos",
        notas: [6, 5, 6],
        asistencia: 85
    },
    {
        nombre: "Benja",
        notas: [7, 5, 7],
        asistencia: 75
    },
    {
        nombre: "Cordoba",
        notas: [9, 9, 9],
        asistencia: 75
    },
    {
        nombre: "Correa",
        notas: [10, 5, 10],
        asistencia: 75
    },
    {
        nombre: "Diez",
        notas: [10, 10, 10],
        asistencia: 50
    },
    {
        nombre: "Duarte",
        notas: [7, 10, 6],
        asistencia: 80
    },
    {
        nombre: "Fernandez",
        notas: [7, 7, 7],
        asistencia: 70
    },
    {
        nombre: "Figueroa",
        notas: [8, 6, 8],
        asistencia: 80
    }
]

// Funcion Calcular el promedio de notas de cada alumno
function calcularPromedioNotas() {
    alumnos.forEach(alumno => {
        let sumaNotas = alumno.notas.reduce((acumulador, nota) => acumulador + nota, 0)
        let alumnoPromedio = sumaNotas / alumno.notas.length
        console.log(alumno.nombre + " tiene un promedio de notas de: " + alumnoPromedio)
    });
}

// Funcion para ordenar alfabéticamente a los alumnos por su nombre
function ordenarAlumnosAlfabeticamente() {
    alumnos.sort((a, b) => a.nombre.localeCompare(b.nombre))
    console.log("Alumnos ordenados alfabéticamente:")
    alumnos.forEach(alumno => console.log(alumno.nombre))
}

// Funcion para saber si un alumno está aprobado o desaprobado
function AprobadosDesaprobados() {
alumnos.forEach(alumno => {
    let promedio = alumno.notas.reduce((acumulador, nota) => acumulador + nota, 0) / alumno.notas.length
    if (promedio >= 6 && alumno.asistencia >= 75) {
        console.log(alumno.nombre + " Aprobado.")
    } else {
        console.log(alumno.nombre + " Desaprobado.")
    }
});
}


// Funcion para agregar un nuevo alumno al array usando un prompt
function agregarAlumno() {
    alumnos.push({
        nombre: prompt("Ingrese el nombre del alumno:"),
        notas: [
            parseFloat(prompt("Ingrese la primera nota:")),
            parseFloat(prompt("Ingrese la segunda nota:")),
            parseFloat(prompt("Ingrese la tercera nota:"))
        ],
        asistencia: parseFloat(prompt("Ingrese el porcentaje de asistencia:"))
    });
    ordenarAlumnosAlfabeticamente(alumnos)
}

// Punto 2

let alumnos2 = [
    {
        nombre: "Sosa",
        notas: [7, 8, 9],
        asistencia: 80
    },
    {
        nombre: "Paz",
        notas: [9, 8, 7],
        asistencia: 90
    },
    {
        nombre: "Nazar",
        notas: [10, 5, 6],
        asistencia: 75
    },
    {
        nombre: "Molina",
        notas: [7, 5, 9],
        asistencia: 80
    },
    {
        nombre: "Lopez",
        notas: [6, 6, 5],
        asistencia: 75
    },
    {
        nombre: "Cordoba II",
        notas: [5, 5, 5],
        asistencia: 70
    },
    {
        nombre: "Brito",
        notas: [6, 6, 6],
        asistencia: 70
    },
    {
        nombre: "Adler",
        notas: [4, 5, 7],
        asistencia: 75
    }
]

// Creamos un nuevo array concatenando los dos arrays de alumnos

let alumnosConcatenados = alumnos2.concat(alumnos)
console.log(alumnosConcatenados)

// Funcion para ordenar alfabeticamnte el nuevo array concatenado

function ordenarAlumnosConcatenados() {
    alumnosConcatenados.sort((a, b) => a.nombre.localeCompare(b.nombre))
    console.log("Alumnos concatenados ordenados alfabéticamente:")
    alumnosConcatenados.forEach(alumno => console.log(alumno.nombre))
}

// Funcion para informar alumnos aprobados en un nuevo array usando filter

function alumnosAprobados() {
    let alumnosAprobados = alumnosConcatenados.filter(alumno => {
        let promedio = alumno.notas.reduce((acumulador, nota) => acumulador + nota, 0) / alumno.notas.length
        return promedio >= 6 && alumno.asistencia >= 75
    })
    console.log("Alumnos aprobados:")
    alumnosAprobados.forEach(alumno => console.log(alumno.nombre))
}

// Funcion para ordenar segun notas (Aprobados y Desaprobados) en un nuevo array
function ordenarPorNotas() {
    let aprobados = alumnosConcatenados.filter(alumno => {
        let promedio = alumno.notas.reduce((acumulador, nota) => acumulador + nota, 0) / alumno.notas.length
        return promedio >= 6 && alumno.asistencia >= 75
    })
    let desaprobados = alumnosConcatenados.filter(alumno => {
        let promedio = alumno.notas.reduce((acumulador, nota) => acumulador + nota, 0) / alumno.notas.length
        return promedio < 6 || alumno.asistencia < 75
    })
    console.log("Alumnos aprobados:")
    aprobados.forEach(alumno => console.log(alumno.nombre))
    console.log("Alumnos desaprobados:")
    desaprobados.forEach(alumno => console.log(alumno.nombre))
}