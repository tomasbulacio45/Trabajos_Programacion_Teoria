// Ejercicio 1: Acceder a propiedades de un objeto
function ejercicioObjeto1() {
  let auto = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020
  }
  console.log(auto.modelo)
}

// Ejercicio 2: Modificar propiedades de un objeto
function ejercicioObjeto2() {
  let persona = {
    nombre: "Pepe",
    edad: 35,
  }
  persona.edad = 38
  persona.profesion = "Programador"
  console.log(persona)
}

// Ejercicio 3: Destructuring de objetos
function ejercicioObjeto3() {
  let libro = {
    titulo: "El Quijote",
    autor: "Miguel de Cervantes",
  }
  const { titulo, autor } = libro
  console.log(titulo,"-", autor)
}

// Ejercicio 4: Array de objetos
function ejercicioObjeto4() {
  let alumnos = [
    { nombre: "Ana", nota: 8 },
    { nombre: "Lisandro", nota: 6 },
    { nombre: "Sebastian", nota: 9 }
  ]
  let mejorNota = alumnos[0]
  for (let alumno of alumnos) {
    if (alumno.nota > mejorNota.nota) {
      mejorNota = alumno
    }
  }
  console.log(mejorNota.nombre)
}

// LLAMADAS (descomentar para probar)
// ejercicioObjeto1();
// ejercicioObjeto2();
// ejercicioObjeto3();
// ejercicioObjeto4();