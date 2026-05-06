// Ejercicio 2 JavaScript

// Este código se ejecuta en el navegador y muestra los resultados en la página web, no en la consola.

// ARRAYS DE ALUMNOS

let alumnos = [
    { nombre: "Alba", notas: [8, 4, 8], asistencia: 75 },
    { nombre: "Alcorta", notas: [0, 7, 9], asistencia: 70 },
    { nombre: "Birt", notas: [7, 0, 8], asistencia: 80 },
    { nombre: "Bustos", notas: [6, 5, 6], asistencia: 85 },
    { nombre: "Benja", notas: [7, 5, 7], asistencia: 75 },
    { nombre: "Cordoba", notas: [9, 9, 9], asistencia: 75 },
    { nombre: "Correa", notas: [10, 5, 10], asistencia: 75 },
    { nombre: "Diez", notas: [10, 10, 10], asistencia: 50 },
    { nombre: "Duarte", notas: [7, 10, 6], asistencia: 80 },
    { nombre: "Fernandez", notas: [7, 7, 7], asistencia: 70 },
    { nombre: "Figueroa", notas: [8, 6, 8], asistencia: 80 }
];

let alumnos2 = [
    { nombre: "Sosa", notas: [7, 8, 9], asistencia: 80 },
    { nombre: "Paz", notas: [9, 8, 7], asistencia: 90 },
    { nombre: "Nazar", notas: [10, 5, 6], asistencia: 75 },
    { nombre: "Molina", notas: [7, 5, 9], asistencia: 80 },
    { nombre: "Lopez", notas: [6, 6, 5], asistencia: 75 },
    { nombre: "Cordoba II", notas: [5, 5, 5], asistencia: 70 },
    { nombre: "Brito", notas: [6, 6, 6], asistencia: 70 },
    { nombre: "Adler", notas: [4, 5, 7], asistencia: 75 }
];

// Array combinado
let alumnosConcatenados = alumnos2.concat(alumnos);

// =========================
// FUNCIONES DE UI
// =========================

function mostrarMensaje(texto) {
    const contenedor = document.getElementById("resultado");
    const p = document.createElement("p");
    p.textContent = texto;
    contenedor.appendChild(p);
}

function limpiarResultado() {
    document.getElementById("resultado").innerHTML = "";
}

function mostrarArray(array) {
    limpiarResultado();

    const contenedor = document.getElementById("resultado");

    array.forEach(alumno => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <p><strong>Notas:</strong> ${alumno.notas.join(", ")}</p>
            <p><strong>Asistencia:</strong> ${alumno.asistencia}%</p>
        `;

        contenedor.appendChild(div);
    });
}

// =========================
// FUNCIONES PRINCIPALES
// =========================

// Promedios
function calcularPromedioNotas() {
    limpiarResultado();

    alumnos.forEach(alumno => {
        let suma = alumno.notas.reduce((a, b) => a + b, 0);
        let promedio = suma / alumno.notas.length;

        mostrarMensaje(`${alumno.nombre} → Promedio: ${promedio.toFixed(2)}`);
    });
}

// Orden alfabético
function ordenarAlumnosAlfabeticamente() {
    alumnos.sort((a, b) => a.nombre.localeCompare(b.nombre));
    mostrarArray(alumnos);
}

// Aprobados / desaprobados
function AprobadosDesaprobados() {
    limpiarResultado();

    alumnos.forEach(alumno => {
        let promedio = alumno.notas.reduce((a, b) => a + b, 0) / alumno.notas.length;

        if (promedio >= 6 && alumno.asistencia >= 75) {
            mostrarMensaje(`${alumno.nombre} → ✅ Aprobado`);
        } else {
            mostrarMensaje(`${alumno.nombre} → ❌ Desaprobado`);
        }
    });
}

// Agregar alumno
function agregarAlumno() {
    alumnos.push({
        nombre: prompt("Nombre:"),
        notas: [
            parseFloat(prompt("Nota 1:")),
            parseFloat(prompt("Nota 2:")),
            parseFloat(prompt("Nota 3:"))
        ],
        asistencia: parseFloat(prompt("Asistencia:"))
    });

    ordenarAlumnosAlfabeticamente();
}

// Ordenar concatenados
function ordenarAlumnosConcatenados() {
    alumnosConcatenados.sort((a, b) => a.nombre.localeCompare(b.nombre));
    mostrarArray(alumnosConcatenados);
}

// Aprobados concatenados
function alumnosAprobados() {
    limpiarResultado();

    let aprobados = alumnosConcatenados.filter(alumno => {
        let promedio = alumno.notas.reduce((a, b) => a + b, 0) / alumno.notas.length;
        return promedio >= 6 && alumno.asistencia >= 75;
    });

    aprobados.forEach(a => mostrarMensaje("✅ " + a.nombre));
}

// Orden por notas
function ordenarPorNotas() {
    limpiarResultado();

    let aprobados = [];
    let desaprobados = [];

    alumnosConcatenados.forEach(alumno => {
        let promedio = alumno.notas.reduce((a, b) => a + b, 0) / alumno.notas.length;

        if (promedio >= 6 && alumno.asistencia >= 75) {
            aprobados.push(alumno);
        } else {
            desaprobados.push(alumno);
        }
    });

    mostrarMensaje("=== APROBADOS ===");
    aprobados.forEach(a => mostrarMensaje("✅ " + a.nombre));

    mostrarMensaje("=== DESAPROBADOS ===");
    desaprobados.forEach(a => mostrarMensaje("❌ " + a.nombre));
}