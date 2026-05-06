// Ejercicio 1
let edad = 20
if (edad >= 18) {
    console.log("Es mayor de edad")
}

// Ejercicio 1 (con prompt)
let edad2 = prompt("Ingrese su edad: ")
if (edad2 >= 18){
    console.log("Es mayor de edad")
}

// Ejercicio 2
let nota = 8
if (nota >= 6){
    console.log("Aprobado")
} else {
    console.log("Desaprobado")
}

// Ejercicio 2 (con prompt)
let nota2 = prompt("Ingrese su nota: ")
if (nota2 >= 6){
    console.log("Aprobado")
} else {
    console.log("Desaprobado")
}

// Ejercicio 3
let usuario = "admin"
let password = "1234"
if (usuario === "admin") {
    if (password === "1234") {
        console.log("Acceso concedido")
    } else {
        console.log("Acceso denegado")
    }
} else {
    console.log("Acceso denegado")
}

// Ejercicio 3 (con prompt)
let usuario2 = prompt("Ingrese el usuario: ")
let password2 = prompt("Ingrese el password: ")
if (usuario2 === "admin") {
    if (password2 === "1234") {
        console.log("Acceso concedido")
    } else {
        console.log("Acceso denegado")
    }
} else {
    console.log("Acceso denegado")
}

// Ejercicio 4
let numero = 20
let mensaje = (numero % 2 === 0) ? "Es par" : "Es impar"
console.log(mensaje)

// Ejercicio 4 (con prompt)
let numero2 = prompt("Ingrese el numero: ")
let mensaje2 = (numero2 % 2 === 0) ? "Es par" : "Es impar"
console.log(mensaje2)

// Ejercicio 5
let dia = 1
switch (dia){
    case 1:
        console.log("Lunes")
        break
    case 2:
        console.log("Martes")
        break
    case 3:
        console.log("Miercoles")
        break
    default:
        console.log("Otro dia")
}

// Ejercicio 5 (con prompt)
let dia2 = prompt("Ingrese un numero del 1 al 3: ")
switch (dia2){
    case "1":
        console.log("Lunes")
        break
    case "2":
        console.log("Martes")
        break
    case "3":
        console.log("Miercoles")
        break
    default:
        console.log("Otro dia")
}

// Ejercicio 6
let edad3 = 20
let esMayor = (edad3 >= 18) ? true : false
console.log(esMayor)

// Ejercicio 6 (con prompt)
let edad4 = prompt("Ingrese la edad: ")
let esMayor2 = (edad4 >= 18) ? true : false
console.log(esMayor2)
